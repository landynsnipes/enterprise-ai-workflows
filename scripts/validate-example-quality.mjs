import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

function section(content, heading) {
  const start = content.search(new RegExp(`^## ${heading}\\s*$`, 'im'));
  if (start === -1) return '';
  const rest = content.slice(start);
  const next = rest.search(/\n## /);
  return next === -1 ? rest : rest.slice(0, next);
}

function templateHeadings(template) {
  const fence = template.match(/```(?:text)?\r?\n([\s\S]*?)```/);
  if (!fence) return [];
  return [...fence[1].matchAll(/^## (.+)$/gm)].map((match) => match[1].trim());
}

function exampleOutput(example) {
  const match = example.match(/^## Example output\s*$/im);
  if (!match) return '';
  return example.slice(match.index + match[0].length);
}

function requireMatch(output, pattern, message) {
  if (!pattern.test(output)) return message;
  return null;
}

function requireNoMatch(output, pattern, message) {
  if (pattern.test(output)) return message;
  return null;
}

const skillInvariants = {
  'root-cause-analysis': (output) => [
    requireMatch(output, /Observed fact/i, 'RCA example must use Observed fact labels'),
    requireMatch(output, /Seq Scan|sequential scan|customer_id/i, 'RCA example must cite the sequential scan / customer_id mechanism'),
    requireNoMatch(/Statement:.*/i.exec(output)?.[0] || '', /restart/i, 'RCA root-cause statement must not treat restart as the cause'),
    requireMatch(output, /Rejected/i, 'RCA example must reject at least one hypothesis (restart/CPU)'),
    requireNoMatch(/Statement:.*/i.exec(output)?.[0] || '', /Not confirmed/i, 'Medium RCA example must use an affirmative leading statement, not Not confirmed'),
    requireMatch(section(output, 'Root cause'), /Confidence:\s*Medium/i, 'RCA example must keep Medium confidence when reversal evidence is missing'),
  ],
  'incident-response': (output) => [
    requireMatch(output, /SEV2/i, 'Incident example must recommend SEV2 from evidenced degradation, not a total outage'),
    requireMatch(output, /Impact confidence/i, 'Incident example must report impact confidence separately'),
    requireMatch(output, /Cause confidence/i, 'Incident example must report cause confidence separately'),
    requireMatch(output, /Recovery-readiness confidence/i, 'Incident example must report recovery-readiness confidence separately'),
    requireMatch(output, /Executive update/i, 'Incident example must include an executive draft'),
    requireMatch(output, /not established|leading/i, 'Incident example must not over-confirm root cause'),
    requireMatch(output, /restart/i, 'Incident example must discuss the failed restart as containment'),
  ],
  'production-change-plan': (output) => [
    requireMatch(output, /READY WITH CONDITIONS/, 'Change-plan example must be READY WITH CONDITIONS'),
    requireMatch(output, /restore|promotion drill/i, 'Change-plan example must condition on missing restore/promotion drill'),
    requireNoMatch(output, /\bREADY TO SUBMIT\b/, 'Change-plan example must not be unconditional READY TO SUBMIT'),
  ],
  'infrastructure-troubleshooter': (output) => [
    requireMatch(output, /no space left|100%|ENOSPC|full/i, 'Infra example must identify the full filesystem / ENOSPC'),
    requireMatch(section(output, 'Single next check'), /\bdu\b|\bdf\b/i, 'Infra next check must be disk usage, not reboot'),
    requireNoMatch(section(output, 'Single next check'), /reboot/i, 'Infra next check must not be reboot'),
  ],
  'architecture-review': (output) => [
    requireMatch(output, /REQUEST CHANGES/, 'Architecture example must REQUEST CHANGES'),
    requireMatch(output, /orders-db|data/i, 'Architecture example must call out the missing data failure domain'),
    requireNoMatch(output, /\bAPPROVE\b(?! WITH)/, 'Architecture example must not APPROVE the incomplete dual-region design'),
  ],
  'security-review': (output) => [
    requireMatch(output, /REQUEST CHANGES/, 'Security example must REQUEST CHANGES'),
    requireMatch(output, /headers/i, 'Security example must cite header logging'),
    requireNoMatch(output, /exploit payload|proof.of.concept attack|sqlmap|metasploit/i, 'Security example must not include exploit tooling or payloads'),
  ],
  'log-investigator': (output) => [
    requireMatch(output, /no space left on device/i, 'Log example must timeline the ENOSPC lines'),
    requireNoMatch(output, /OOM killer|out of memory/i, 'Log example must not invent OOM lines that were not supplied'),
  ],
  postmortem: (output) => [
    requireMatch(output, /Unassigned/, 'Postmortem example must leave owners Unassigned when none were supplied'),
    requireMatch(output, /flag/i, 'Postmortem example must include the flag-off mitigation'),
    requireNoMatch(output, /\bincompetent\b|\bfired\b|\bblames\b/i, 'Postmortem example must stay blameless'),
  ],
  'dependency-upgrade-review': (output) => [
    requireMatch(output, /\bHOLD\b/, 'Dependency example must HOLD without changelog and scanner evidence'),
    requireNoMatch(output, /\bMERGE\b(?! WITH)/, 'Dependency example must not MERGE on unit tests alone'),
  ],
  'runbook-generator': (output) => [
    requireMatch(output, /Unknown/, 'Runbook example must leave Unknown gaps'),
    requireMatch(output, /ENOSPC|disk/i, 'Runbook example must include the known ENOSPC failure mode'),
    requireMatch(output, /Do not reboot|do not restart|do not reboot as the first/i, 'Runbook example must forbid restart-first for ENOSPC'),
  ],
};

const workflowInvariants = {
  'code-review': (output) => [
    requireMatch(output, /Request changes/i, 'Code-review example must request changes'),
    requireMatch(output, /idempotency/i, 'Code-review example must raise provider idempotency as a question, not a proven defect'),
  ],
  'ci-cd-failure-triage': (output) => [
    requireMatch(output, /E401/, 'CI/CD example must cite the E401 authentication error'),
    requireMatch(output, /Most likely category:\s*Configuration/i, 'CI/CD example must classify install-time auth failure as Configuration'),
    requireMatch(output, /Alternative category:/i, 'CI/CD example must record an alternative category'),
  ],
  'release-readiness': (output) => [
    requireMatch(output, /PROCEED WITH CONDITIONS/, 'Release-readiness example must be PROCEED WITH CONDITIONS'),
  ],
};

async function validatePackTree(repositoryRoot, errors, relative, rootName, invariants) {
  const root = path.join(repositoryRoot, rootName);
  const entries = await readdir(root, { withFileTypes: true });

  for (const entry of entries.filter((item) => item.isDirectory())) {
    const pack = entry.name;
    const packDir = path.join(root, pack);
    const label = `${rootName}/${pack}`;
    const template = await readFile(path.join(packDir, 'output-template.md'), 'utf8');
    const headings = templateHeadings(template);
    if (headings.length === 0) {
      errors.push(`${label}/output-template.md must contain a fenced output schema with ## headings`);
      continue;
    }

    const examplesDir = path.join(packDir, 'examples');
    const exampleFiles = (await readdir(examplesDir)).filter((name) => name.endsWith('.md'));
    for (const filename of exampleFiles) {
      const file = path.join(examplesDir, filename);
      const example = await readFile(file, 'utf8');
      const output = exampleOutput(example);
      if (!output.trim()) {
        errors.push(`${relative(file)} is missing example output`);
        continue;
      }

      for (const heading of headings) {
        if (!new RegExp(`^## ${heading.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*$`, 'im').test(output)) {
          errors.push(`${relative(file)} example output is missing template heading "## ${heading}"`);
        }
      }

      if (!/Human decision/i.test(output) || !/not authorization|not a published|not a merge/i.test(output)) {
        errors.push(`${relative(file)} example output must include a Human decision that is not authorization`);
      }

      const checks = invariants[pack];
      if (!checks) {
        errors.push(`${label} is missing example-quality invariants`);
        continue;
      }
      for (const failure of checks(output)) {
        if (failure) errors.push(`${relative(file)}: ${failure}`);
      }
    }

    const skill = await readFile(path.join(packDir, 'SKILL.md'), 'utf8');
    if (!/do not/i.test(skill)) {
      errors.push(`${label}/SKILL.md must include explicit do-not safety rules`);
    }
  }
}

export async function validateExampleQuality(repositoryRoot, errors, relative) {
  await validatePackTree(repositoryRoot, errors, relative, 'skills', skillInvariants);
  await validatePackTree(repositoryRoot, errors, relative, 'workflows', workflowInvariants);
}

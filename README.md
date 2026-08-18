# Enterprise AI Workflows

Reusable, evidence-first workflow packs and agent skills for enterprise engineering and operations. Use them in ChatGPT, Claude, or Cursor to review a change, triage a pipeline, plan a production change, or investigate an incident. People still own the merge, the deploy, the incident call, and any production change.

## What this repository is

A public library of bounded jobs for AI agents. Each pack requires evidence, separates facts from guesses, and stops before consequential action. Skills use the shared `SKILL.md` format so the same instructions can load in Claude and Cursor, with a thin copy-paste adapter for ChatGPT.

## Delivery and investigation

```text
Review change -> diagnose pipeline -> decide release readiness
Incident response -> logs/timeline -> root cause -> postmortem
Plan production change -> validate -> rollback evidence
```

Use one pack on its own, or keep the outputs as an evidence trail.

## Agent skills

### Operations

- [Incident response](skills/incident-response/) — severity, blast radius, containment options, validation, and engineering plus executive drafts
- [Root-cause analysis](skills/root-cause-analysis/) — causal chain with fact/inference/assumption/unknown labels; forbids restart-as-cause
- [Log investigator](skills/log-investigator/) — timelines, signatures, and one next check from a log dump
- [Postmortem](skills/postmortem/) — blameless review, contributing factors, unassigned actions when owners are missing
- [Infrastructure troubleshooter](skills/infrastructure-troubleshooter/) — Linux, network, or Kubernetes, one layer and one next check at a time
- [Runbook generator](skills/runbook-generator/) — runbooks from supplied docs, with gaps left explicit

### Infrastructure and change

- [Production change plan](skills/production-change-plan/) — prechecks, implementation, monitoring, rollback triggers, closure evidence
- [Architecture review](skills/architecture-review/) — review-board labels: approve, approve with conditions, request changes, or insufficient evidence

### Security and dependencies

- [Security review](skills/security-review/) — attack surface, auth, secrets, and data exposure from supplied diffs; no exploit steps
- [Dependency upgrade review](skills/dependency-upgrade-review/) — breaking changes, CVEs, and rollout risk only from supplied notes and scans

## Workflow packs

### [AI-assisted code review](workflows/code-review/)

Turn a merge request or pull request into a structured review:

- Summarize the intended change
- Identify architectural, reliability, and maintainability risks
- Check test coverage and deployment implications
- Draft specific review feedback
- Separate confirmed findings from questions and assumptions

### [CI/CD failure triage](workflows/ci-cd-failure-triage/)

Turn a failed pipeline into a focused investigation:

- Interpret the failing job and relevant logs
- Identify the likely failure category and owner
- Distinguish a code defect from environment, dependency, or configuration failure
- Propose the smallest safe next action
- Draft an issue, incident update, or handoff summary

### [Release readiness](workflows/release-readiness/)

Turn delivery evidence into a human-owned release recommendation:

- Inventory change scope, tests, pipelines, dependencies, and approvals
- Assess deployment, validation, monitoring, and rollback readiness
- Separate confirmed risks from missing evidence
- Recommend proceed, proceed with conditions, or hold
- Define the smallest safe next action and decision checkpoint

## How the packs work

Each pack is a job with required inputs, not a generic prompt. Cite the evidence you actually supplied. Keep approvals, merges, deploys, rollbacks, incident declarations, and production changes with a person. Rename terms to match your tools.

New skills live under `skills/` with `SKILL.md` as the canonical instructions and thin adapters for ChatGPT, Claude, and Cursor. Existing delivery packs under `workflows/` keep copy-paste `prompt.md` files and now include `SKILL.md` so agents can load them the same way.

## Quick start

1. Open a skill or workflow pack and collect the inputs listed in its README.
2. Load it in your tool: copy the prompt, paste the `SKILL.md` body, or install the skill folder (see the pack adapters).
3. Attach or paste only sanitized, relevant evidence.
4. Ask the model to use the pack's output template.
5. Verify the evidence and decide the next action as the human reviewer.

Start with [incident response](skills/incident-response/), [root-cause analysis](skills/root-cause-analysis/), [code review](workflows/code-review/), or [production change plan](skills/production-change-plan/). Every pack includes a sanitized worked example.

## Validate the repository

Requires Node.js (no packages to install):

```sh
node scripts/validate-workflow-packs.mjs
```

See [VALIDATION.md](VALIDATION.md) for the manual validation matrix. `node scripts/validate-workflow-packs.mjs` also checks example outputs against each skill’s template headings and hard-rule invariants (for example, RCA must not name restart as the root-cause statement). ChatGPT and Claude product runs are recorded only after they are actually performed.

## Boundaries

These packs prepare analysis and draft communication. They do not connect to source-control, CI/CD, ticketing, or production systems. They do not approve pull requests, merge code, deploy software, declare incidents, or replace accountable engineering judgment.

## Repository layout

```text
skills/
  architecture-review/
  dependency-upgrade-review/
  incident-response/
  infrastructure-troubleshooter/
  log-investigator/
  postmortem/
  production-change-plan/
  root-cause-analysis/
  runbook-generator/
  security-review/
workflows/
  code-review/
  ci-cd-failure-triage/
  release-readiness/
scripts/
  validate-workflow-packs.mjs
AGENTS.md
CHANGELOG.md
CONTRIBUTING.md
VALIDATION.md
SKILL_PACK_STANDARD.md
WORKFLOW_PACK_STANDARD.md
LICENSE
```

## Contributing and license

See [CONTRIBUTING.md](CONTRIBUTING.md), the [Skill Pack Standard](SKILL_PACK_STANDARD.md), and the [Workflow Pack Standard](WORKFLOW_PACK_STANDARD.md) before proposing a new pack or changing an existing one. See [CHANGELOG.md](CHANGELOG.md) for release history.

Licensed under the [Apache License 2.0](LICENSE).

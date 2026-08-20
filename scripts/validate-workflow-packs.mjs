#!/usr/bin/env node

import { access, readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { validateExampleQuality } from './validate-example-quality.mjs';

const repositoryRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const workflowsRoot = path.join(repositoryRoot, 'workflows');
const skillsRoot = path.join(repositoryRoot, 'skills');
const workflowRequiredFiles = ['README.md', 'prompt.md', 'output-template.md', 'SKILL.md'];
const skillRequiredFiles = ['README.md', 'output-template.md', 'SKILL.md'];
const skillAdapters = ['chatgpt.md', 'claude.md', 'cursor.md'];
const ignoredDirectories = new Set(['.git', 'node_modules']);
const errors = [];
const namePattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const evidenceHeading = /## (?:Supplied evidence|Review inputs|Triage inputs)/i;

async function exists(target) {
  try {
    await access(target);
    return true;
  } catch {
    return false;
  }
}

async function markdownFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    if (entry.isDirectory()) {
      if (!ignoredDirectories.has(entry.name)) {
        files.push(...await markdownFiles(path.join(directory, entry.name)));
      }
    } else if (entry.isFile() && entry.name.endsWith('.md')) {
      files.push(path.join(directory, entry.name));
    }
  }

  return files;
}

function relative(target) {
  return path.relative(repositoryRoot, target) || '.';
}

function localMarkdownTargets(content) {
  const targets = [];
  const linkPattern = /!?\[[^\]]*\]\(([^\s)]+)(?:\s+[^)]*)?\)/g;

  for (const match of content.matchAll(linkPattern)) {
    const target = match[1].replace(/^<|>$/g, '');
    if (
      target.startsWith('#') ||
      target.startsWith('/') ||
      /^[a-z][a-z0-9+.-]*:/i.test(target)
    ) {
      continue;
    }
    targets.push(target);
  }

  return targets;
}

function parseFrontmatter(content, file) {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  if (!match) {
    errors.push(`${relative(file)} must start with YAML frontmatter`);
    return null;
  }

  const fields = {};
  for (const line of match[1].split(/\r?\n/)) {
    const field = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (!field) continue;
    fields[field[1]] = field[2].trim().replace(/^['"]|['"]$/g, '');
  }
  return fields;
}

function stripFrontmatter(content) {
  return content.replace(/^---\r?\n[\s\S]*?\r?\n---(?:\r?\n|$)/, '');
}

function extractFirstTextFence(content) {
  const match = content.match(/```text\r?\n([\s\S]*?)```/);
  return match ? match[1] : '';
}

function normalizeForAlignment(text) {
  return text
    .replace(/\[output-template\.md\]\(output-template\.md\)/gi, 'the output template')
    .replace(/the output template in this workflow pack/gi, 'the output template')
    .replace(/the supplied output template/gi, 'the output template')
    .replace(/you are assisting a human (?:engineer|owner) with/gi, 'assist a human with')
    .replace(/assist a human engineer with/gi, 'assist a human with')
    .replace(/assist a human owner with/gi, 'assist a human with')
    .replace(/[*`]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

function validatePromptSkillAlignment(packName, prompt, skill) {
  const fence = extractFirstTextFence(prompt);
  if (!fence.trim()) {
    errors.push(`${packName}/prompt.md must contain a fenced copy-paste prompt`);
    return;
  }

  const skillNorm = normalizeForAlignment(stripFrontmatter(skill));
  const paragraphs = fence.split(/\n\s*\n/).map((paragraph) => paragraph.trim()).filter((paragraph) => paragraph.length >= 60);

  for (const paragraph of paragraphs) {
    const needle = normalizeForAlignment(paragraph).slice(0, 120);
    if (needle.length < 40) continue;
    if (!skillNorm.includes(needle)) {
      errors.push(`${packName}/SKILL.md is missing aligned prompt.md text starting: "${paragraph.slice(0, 80)}"`);
    }
  }

  if (/## Optional follow-up prompts/i.test(prompt) && !/follow-up/i.test(skill)) {
    errors.push(`${packName}/SKILL.md must point to optional follow-up prompts in prompt.md`);
  }
}

function validateSkillFrontmatter(file, expectedName, content) {
  const fields = parseFrontmatter(content, file);
  if (!fields) return;

  const name = fields.name || '';
  const description = fields.description || '';

  if (!namePattern.test(name) || name.length > 64) {
    errors.push(`${relative(file)} frontmatter name must be lowercase alphanumeric with hyphens, max 64 characters`);
  } else if (name !== expectedName) {
    errors.push(`${relative(file)} frontmatter name "${name}" must match directory "${expectedName}"`);
  }

  if (!description || description.length > 1024) {
    errors.push(`${relative(file)} frontmatter description must be 1–1024 characters`);
  }
}

async function validateLinks(file) {
  const content = await readFile(file, 'utf8');

  for (const target of localMarkdownTargets(content)) {
    const pathname = decodeURIComponent(target.split(/[?#]/, 1)[0]);
    const resolved = path.resolve(path.dirname(file), pathname);
    if (!await exists(resolved)) {
      errors.push(`${relative(file)} links to missing path: ${target}`);
    }
  }
}

async function validateExample(example) {
  const content = await readFile(example, 'utf8');
  if (!content.trim()) {
    errors.push(`${relative(example)} must not be empty`);
  }
  if (!evidenceHeading.test(content)) {
    errors.push(`${relative(example)} must include a supplied-evidence section`);
  }
  if (!/## Example output/i.test(content)) {
    errors.push(`${relative(example)} must include a completed example-output section`);
  }
}

async function validateExamples(packDirectory, packLabel) {
  const examplesDirectory = path.join(packDirectory, 'examples');
  const examples = await exists(examplesDirectory)
    ? (await markdownFiles(examplesDirectory)).filter((file) => file.endsWith('.md'))
    : [];
  if (examples.length === 0) {
    errors.push(`${packLabel} must contain at least one Markdown worked example in examples/`);
    return [];
  }
  for (const example of examples) {
    await validateExample(example);
  }
  return examples;
}

function requiredReadmeLinks(readme, requiredFilenames, packLabel) {
  const links = localMarkdownTargets(readme).map((target) => target.split(/[?#]/, 1)[0]);
  for (const filename of requiredFilenames) {
    if (!links.includes(filename)) {
      errors.push(`${packLabel}/README.md must link to ${filename}`);
    }
  }
  if (!links.some((target) => target.startsWith('examples/') && target.endsWith('.md'))) {
    errors.push(`${packLabel}/README.md must link to a worked example in examples/`);
  }
}

async function validateWorkflowPack(packName) {
  const packDirectory = path.join(workflowsRoot, packName);
  const readmePath = path.join(packDirectory, 'README.md');

  for (const filename of workflowRequiredFiles) {
    const file = path.join(packDirectory, filename);
    if (!await exists(file)) {
      errors.push(`${packName} is missing required file: ${filename}`);
      continue;
    }
    const content = await readFile(file, 'utf8');
    if (!content.trim()) {
      errors.push(`${packName}/${filename} must not be empty`);
    }
    if (filename === 'SKILL.md') {
      validateSkillFrontmatter(file, packName, content);
    }
  }

  const promptPath = path.join(packDirectory, 'prompt.md');
  const skillPath = path.join(packDirectory, 'SKILL.md');
  if (await exists(promptPath) && await exists(skillPath)) {
    validatePromptSkillAlignment(
      packName,
      await readFile(promptPath, 'utf8'),
      await readFile(skillPath, 'utf8'),
    );
  }

  await validateExamples(packDirectory, packName);

  if (await exists(readmePath)) {
    const readme = await readFile(readmePath, 'utf8');
    requiredReadmeLinks(readme, ['prompt.md', 'output-template.md', 'SKILL.md'], packName);
  }
}

async function validateSkillPack(packName) {
  const packDirectory = path.join(skillsRoot, packName);
  const readmePath = path.join(packDirectory, 'README.md');
  const packLabel = `skills/${packName}`;

  for (const filename of skillRequiredFiles) {
    const file = path.join(packDirectory, filename);
    if (!await exists(file)) {
      errors.push(`${packLabel} is missing required file: ${filename}`);
      continue;
    }
    const content = await readFile(file, 'utf8');
    if (!content.trim()) {
      errors.push(`${packLabel}/${filename} must not be empty`);
    }
    if (filename === 'SKILL.md') {
      validateSkillFrontmatter(file, packName, content);
    }
  }

  for (const filename of skillAdapters) {
    const file = path.join(packDirectory, 'adapters', filename);
    if (!await exists(file)) {
      errors.push(`${packLabel} is missing required adapter: adapters/${filename}`);
      continue;
    }
    if (!(await readFile(file, 'utf8')).trim()) {
      errors.push(`${packLabel}/adapters/${filename} must not be empty`);
    }
  }

  await validateExamples(packDirectory, packLabel);

  if (await exists(readmePath)) {
    const readme = await readFile(readmePath, 'utf8');
    requiredReadmeLinks(readme, ['output-template.md', 'SKILL.md'], packLabel);
    const links = localMarkdownTargets(readme).map((target) => target.split(/[?#]/, 1)[0]);
    for (const adapter of ['adapters/chatgpt.md', 'adapters/claude.md', 'adapters/cursor.md']) {
      if (!links.includes(adapter)) {
        errors.push(`${packLabel}/README.md must link to ${adapter}`);
      }
    }
  }
}

async function validatePackRoot(root, validator, missingMessage) {
  if (!await exists(root)) {
    errors.push(missingMessage);
    return;
  }
  const entries = await readdir(root, { withFileTypes: true });
  const packs = entries.filter((entry) => entry.isDirectory()).map((entry) => entry.name).sort();
  if (packs.length === 0) {
    errors.push(`No packs found in ${relative(root)}`);
  }
  await Promise.all(packs.map(validator));
}

await validatePackRoot(workflowsRoot, validateWorkflowPack, 'Missing workflows directory');
if (await exists(skillsRoot)) {
  await validatePackRoot(skillsRoot, validateSkillPack, 'Missing skills directory');
}

for (const file of await markdownFiles(repositoryRoot)) {
  await validateLinks(file);
}

if (await exists(skillsRoot)) {
  await validateExampleQuality(repositoryRoot, errors, relative);
}

if (errors.length > 0) {
  console.error('Workflow-pack validation failed:');
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log('Workflow-pack validation passed.');
}

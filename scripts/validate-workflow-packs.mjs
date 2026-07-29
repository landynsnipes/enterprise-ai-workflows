#!/usr/bin/env node

import { access, readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repositoryRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const workflowsRoot = path.join(repositoryRoot, 'workflows');
const requiredFiles = ['README.md', 'prompt.md', 'output-template.md'];
const ignoredDirectories = new Set(['.git', 'node_modules']);
const errors = [];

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

async function validatePack(packName) {
  const packDirectory = path.join(workflowsRoot, packName);
  const readmePath = path.join(packDirectory, 'README.md');

  for (const filename of requiredFiles) {
    const file = path.join(packDirectory, filename);
    if (!await exists(file)) {
      errors.push(`${packName} is missing required file: ${filename}`);
      continue;
    }
    if (!(await readFile(file, 'utf8')).trim()) {
      errors.push(`${packName}/${filename} must not be empty`);
    }
  }

  const examplesDirectory = path.join(packDirectory, 'examples');
  const examples = await exists(examplesDirectory)
    ? (await markdownFiles(examplesDirectory)).filter((file) => file.endsWith('.md'))
    : [];
  if (examples.length === 0) {
    errors.push(`${packName} must contain at least one Markdown worked example in examples/`);
  }

  for (const example of examples) {
    const content = await readFile(example, 'utf8');
    if (!content.trim()) {
      errors.push(`${relative(example)} must not be empty`);
    }
    if (!/## (?:Supplied evidence|Review inputs|Triage inputs)/i.test(content)) {
      errors.push(`${relative(example)} must include a supplied-evidence section`);
    }
    if (!/## Example output/i.test(content)) {
      errors.push(`${relative(example)} must include a completed example-output section`);
    }
  }

  if (await exists(readmePath)) {
    const readme = await readFile(readmePath, 'utf8');
    const links = localMarkdownTargets(readme).map((target) => target.split(/[?#]/, 1)[0]);
    for (const filename of requiredFiles.slice(1)) {
      if (!links.includes(filename)) {
        errors.push(`${packName}/README.md must link to ${filename}`);
      }
    }
    if (!links.some((target) => target.startsWith('examples/') && target.endsWith('.md'))) {
      errors.push(`${packName}/README.md must link to a worked example in examples/`);
    }
  }
}

if (!await exists(workflowsRoot)) {
  errors.push('Missing workflows directory');
} else {
  const entries = await readdir(workflowsRoot, { withFileTypes: true });
  const packs = entries.filter((entry) => entry.isDirectory()).map((entry) => entry.name).sort();
  if (packs.length === 0) {
    errors.push('No workflow packs found in workflows/');
  }
  await Promise.all(packs.map(validatePack));
}

for (const file of await markdownFiles(repositoryRoot)) {
  await validateLinks(file);
}

if (errors.length > 0) {
  console.error('Workflow-pack validation failed:');
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log('Workflow-pack validation passed.');
}

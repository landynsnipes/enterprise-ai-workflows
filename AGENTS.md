# Repository Guidance

## Purpose

This repository contains public, reusable workflow packs for AI-assisted enterprise engineering and operations work. Each pack must help a human complete a bounded job using evidence, while keeping consequential decisions and actions human-controlled.

## Repository boundaries

- Treat `/home/landynsnipes/LandynSnipes-Enterprise-AI` as planning reference only. Do not edit, copy into, commit, or publish that directory from this repository.
- Never include credentials, access tokens, customer data, production logs containing sensitive data, or internal URLs in examples.
- Do not claim an integration, automation, or test result that the repository does not provide.

## Workflow-pack standard

Each workflow pack should include:

- A README that identifies the user, problem, inputs, outcome, boundaries, and use steps.
- A copyable prompt that limits conclusions to supplied evidence.
- A reusable output template.
- At least one realistic, sanitized example with inputs and the resulting output.

Use specific evidence citations. Separate confirmed findings from assumptions and questions. Recommend the smallest safe next action. Do not authorize or perform merges, deployments, or production changes.

## Documentation conventions

- Use Markdown and relative links that render on GitHub.
- Keep prompts compatible with both ChatGPT and Claude unless a pack says otherwise.
- Prefer concise, practical language over generic AI advice.
- When changing a pack, verify its local links and review examples for accidental sensitive information.

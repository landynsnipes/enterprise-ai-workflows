# Contributing

Thank you for helping improve Enterprise AI Workflows.

## What belongs here

Contributions should improve a bounded, evidence-first workflow for real enterprise engineering or operations work. A workflow pack should help a human prepare analysis, a decision, or a draft while leaving consequential actions under human control.

## Workflow-pack requirements

Every new pack must include:

- `README.md` describing the user, job, inputs, steps, boundaries, and quality standard.
- `prompt.md` that limits conclusions to supplied evidence.
- `output-template.md` with a reusable, decision-oriented structure.
- At least one realistic, sanitized worked example containing both inputs and output.

Use relative links, concise language, and platform-neutral instructions compatible with ChatGPT and Claude.

## Quality checklist

Before opening a pull request:

- Verify every local Markdown link.
- Remove credentials, customer data, internal URLs, and sensitive logs.
- Separate confirmed facts from assumptions, gaps, and questions.
- Require specific evidence citations for material claims.
- Recommend the smallest safe next action.
- Keep approvals, merges, deployments, production changes, and external communication human-controlled.
- Run the example through both ChatGPT and Claude and correct material ambiguity or inconsistency.

## Pull requests

Keep each pull request focused on one workflow or one repository-wide improvement. Explain:

- the job the change supports;
- the evidence and output shape;
- the example used for validation;
- known limitations or unresolved questions.

By contributing, you agree that your contribution will be licensed under this repository’s Apache License 2.0.

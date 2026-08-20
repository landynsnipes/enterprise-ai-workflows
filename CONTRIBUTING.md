# Contributing

## What belongs here

A pack should help someone prepare analysis, a decision, or a draft for a real engineering or operations job. Consequential actions stay with a person.

Prefer a new **skill pack** under `skills/` when the job should load in Claude or Cursor as a `SKILL.md` directory. Keep or update a **workflow pack** under `workflows/` when the primary use is ChatGPT/Claude copy-paste and the pack already exists.

## Skill-pack requirements

Every new skill under `skills/` must include:

- `SKILL.md` with `name` and `description` frontmatter; `name` must match the directory.
- `README.md` describing the user, job, inputs, steps, boundaries, and quality standard.
- `output-template.md` with a reusable, decision-oriented structure.
- At least one realistic, sanitized worked example containing both inputs and output.
- Thin adapters in `adapters/` for ChatGPT, Claude, and Cursor that do not fork the instructions.

Follow the [Skill Pack Standard](SKILL_PACK_STANDARD.md). Do not invent telemetry, confirm a cause from symptoms alone, or authorize production action.

## Workflow-pack requirements

Every pack under `workflows/` must include:

- `README.md` describing the user, job, inputs, steps, boundaries, and quality standard.
- `SKILL.md` with `name` and `description` frontmatter; `name` must match the directory.
- `prompt.md` that limits conclusions to supplied evidence.
- `output-template.md` with a reusable, decision-oriented structure.
- At least one realistic, sanitized worked example containing both inputs and output.

Keep `SKILL.md` and `prompt.md` aligned; the validator checks that. Point `SKILL.md` at any optional follow-up prompts instead of dropping them. Include a Human decision that is not authorization. Workflow packs keep the shorter confirmed-vs-assumption split; they do not require skill-pack epistemic labels.

## Quality checklist

Before opening a pull request:

- Verify every local Markdown link.
- Remove credentials, customer data, internal URLs, and sensitive logs.
- Separate confirmed facts from inferences, assumptions, gaps, and questions.
- Require specific evidence citations for material claims.
- Recommend the smallest safe next action.
- Keep approvals, merges, deployments, production changes, and external communication human-controlled.
- Run `node scripts/validate-workflow-packs.mjs`.
- Run the example through at least one target product and record the result in `VALIDATION.md`.

## Pull requests

Keep each pull request focused on one workflow, one skill, or one repository-wide improvement. Explain:

- the job the change supports;
- the evidence and output shape;
- the example used for validation;
- known limitations or unresolved questions.

By contributing, you agree that your contribution will be licensed under this repository’s Apache License 2.0.

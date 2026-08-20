# Skill Pack Standard

Use this checklist when creating or reviewing an agent skill pack. New work lives under `skills/`. Existing ChatGPT/Claude copy-paste packs under `workflows/` remain valid and should also include a thin `SKILL.md` adapter.

This standard extends the [Workflow Pack Standard](WORKFLOW_PACK_STANDARD.md). Skills keep the same evidence, human-control, and example requirements. They add the emerging `SKILL.md` contract so the same pack can load in Claude, Cursor, and ChatGPT without three separate implementations.

## Canonical format

Each skill is a directory whose name matches the `name` field in `SKILL.md`.

```text
skills/skill-name/
  SKILL.md
  README.md
  output-template.md
  examples/
    sanitized-example.md
  adapters/
    chatgpt.md
    claude.md
    cursor.md
```

`SKILL.md` is the source of truth for agent instructions. Do not maintain a second, diverging `prompt.md` unless the skill also exists as a legacy workflow pack. Legacy packs under `workflows/` keep a copy-paste `prompt.md`; `SKILL.md` must stay aligned with that prompt’s core instructions and must point at any optional follow-up prompts rather than dropping them.

Workflow packs use confirmed facts, assumptions, missing evidence, and questions. They do not require the four-way `Observed fact` / `Inference` / `Assumption` / `Unknown` labels that skills require. That split is intentional: workflow packs stay shorter for ChatGPT copy-paste. Do not treat the missing labels as a defect, and do not silently mix the two contracts in one pack.

## Required SKILL.md metadata

`SKILL.md` must start with YAML frontmatter:

- `name`: lowercase letters, numbers, and hyphens only; max 64 characters; must match the directory name.
- `description`: 1–1024 characters; third person; states what the skill does and when to use it, with trigger terms.

Optional: `license: Apache-2.0`.

Keep the `SKILL.md` body under 500 lines. Put branch-specific detail in `references/` and load it only when needed.

## Required structure

- [ ] `SKILL.md` contains valid frontmatter and instructions that limit conclusions to supplied evidence.
- [ ] `README.md` identifies the user, bounded job, required inputs, workflow, outcome, and limitations.
- [ ] `output-template.md` separates findings, uncertainty, decision, and next action.
- [ ] Worked example contains sanitized evidence and a complete example output.
- [ ] Thin adapters explain how to load the same pack in ChatGPT, Claude, and Cursor. They do not fork the instructions.
- [ ] All Markdown links resolve locally.

## Shared reasoning contract

Every skill must require the agent to:

- Label material claims as `Observed fact`, `Inference`, `Assumption`, or `Unknown`.
- Cite the specific supplied source for every material claim.
- State confidence as `High`, `Medium`, or `Low` and calibrate it to the evidence.
- List explicit unknowns and the smallest test that would resolve each one.
- Recommend the smallest safe next action and name an owner or decision checkpoint.
- Keep approvals, production changes, external communication, and other consequential actions human-controlled.

## Evidence quality

- [ ] Material claims require specific source citations.
- [ ] Confirmed facts are separate from inferences, assumptions, missing inputs, and questions.
- [ ] Missing evidence is not presented as proof of failure or as a confirmed cause.
- [ ] Symptom-to-action jumps (for example, high CPU therefore restart) are forbidden unless the supplied evidence directly establishes that action as a confirmed remedy.

## Human control

- [ ] The skill prepares analysis or drafts; it does not authorize consequential action.
- [ ] Approvals, merges, deployments, production changes, rollbacks, incident declarations, and external communication remain human-controlled.
- [ ] Decision labels, if used, are recommendations for a human process, not authorization.

## Validation

- [ ] Example was reviewed for accidental sensitive information.
- [ ] Prompt/skill and example were run manually in at least one target product, with results recorded in [VALIDATION.md](VALIDATION.md).
- [ ] Material differences or unclear instructions were corrected or documented.
- [ ] `node scripts/validate-workflow-packs.mjs` passes.

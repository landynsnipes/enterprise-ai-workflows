# Workflow Pack Standard

Use this checklist when creating or reviewing a workflow pack under `workflows/`. New agent skills should follow the [Skill Pack Standard](SKILL_PACK_STANDARD.md).

## Required structure

- [ ] README identifies the user, bounded job, required inputs, workflow, outcome, and limitations.
- [ ] `SKILL.md` has `name` and `description` frontmatter; `name` matches the directory.
- [ ] `SKILL.md` core instructions stay aligned with `prompt.md`; optional follow-ups in `prompt.md` are linked from `SKILL.md`.
- [ ] Output template includes a Human decision that is not authorization.
- [ ] Prompt limits conclusions to supplied evidence and prohibits invented context.
- [ ] Output template separates findings, uncertainty, decision, and next action.
- [ ] Worked example contains sanitized evidence and a complete example output.
- [ ] All Markdown links resolve locally.

## Evidence quality

- [ ] Material claims require specific source citations.
- [ ] Confirmed facts are separate from assumptions, missing inputs, and questions.
- [ ] Confidence is calibrated to the supplied evidence.
- [ ] Missing evidence is not presented as proof of failure.

Workflow packs do not require the skill-pack epistemic labels (`Observed fact` / `Inference` / `Assumption` / `Unknown`). Use the shorter confirmed-vs-assumption split unless you are converting the pack into a full skill.

## Human control

- [ ] The workflow prepares analysis or drafts; it does not authorize consequential action.
- [ ] Approvals, merges, deployments, production changes, and external communication remain human-controlled.
- [ ] The output recommends the smallest safe next action and names an owner or decision checkpoint.

## Validation

- [ ] Example was reviewed for accidental sensitive information.
- [ ] Prompt and example were run manually in ChatGPT.
- [ ] Prompt and example were run manually in Claude.
- [ ] Material differences or unclear instructions were corrected or documented.

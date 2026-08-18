# Cursor adapter

1. Copy `skills/root-cause-analysis/` to `.cursor/skills/root-cause-analysis/` in the project that owns the incident evidence, or keep this repository open and @-mention the skill.
2. Confirm the folder name matches the `name` field in `SKILL.md`.
3. Provide sanitized alerts, logs, diffs, and metrics in the chat. Ask for root-cause analysis using this skill.
4. Require the [output template](../output-template.md).

Do not duplicate these instructions in `.cursor/rules` unless you are adding organization-specific evidence sources. Keep causal rules in `SKILL.md`.

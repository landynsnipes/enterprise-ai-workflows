# Runbook Generator

Turn architecture and ops notes into a runbook with ChatGPT, Claude, or Cursor using only the evidence you supply.

The skill will leave holes instead of inventing dashboards, ports, or pager targets.

## Use this skill when

- A service has tribal knowledge and no runbook
- You are refreshing a runbook after an incident
- You need diagnostics that record evidence, not a restart-first script

## What to provide

- Architecture or service README
- Existing alerts and dashboards (names)
- Known failure modes
- Escalation policy if it exists

## How to use it

1. Attach sanitized docs.
2. Load the skill using the [ChatGPT](adapters/chatgpt.md), [Claude](adapters/claude.md), or [Cursor](adapters/cursor.md) adapter.
3. Use the [output template](output-template.md).
4. Fill Unknowns before anyone runs it in anger.

For a complete dry run, see the [checkout-api runbook example](examples/checkout-api-runbook.md).

## Pack contents

- [Skill instructions](SKILL.md)
- [Output template](output-template.md)
- [Worked example](examples/checkout-api-runbook.md)

## Boundaries

- Incomplete evidence produces an incomplete runbook on purpose.
- For live diagnosis see [infrastructure-troubleshooter](../infrastructure-troubleshooter/). This skill does not execute a runbook.

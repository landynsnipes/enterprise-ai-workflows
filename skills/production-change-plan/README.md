# Production Change Plan

Turn a production change request into an implementation, validation, monitoring, and rollback plan using only the evidence you supply.

This skill does not approve the change, run it, or roll it back.

## Use this skill when

- Planning a version upgrade, schema change, flag flip, or maintenance window.
- You need rollback triggers and a rollback procedure before a change-advisory review.
- You need closure evidence so “done” is not just “we deployed.”

## What to provide

- Current and target state (for example PostgreSQL 16.4 → 16.7)
- Affected services, dependencies, and data
- Window, environment, and owner
- Test or staging evidence
- Monitoring and rollback evidence
- Ticket or policy requirements if they exist

Remove credentials and internal URLs.

## How to use it

1. Collect and sanitize the evidence.
2. Load the skill using the [ChatGPT](adapters/chatgpt.md), [Claude](adapters/claude.md), or [Cursor](adapters/cursor.md) adapter.
3. Ask for the [output template](output-template.md).
4. Submit the plan through your change process yourself.

For a complete dry run, see the [PostgreSQL minor-upgrade example](examples/postgres-minor-upgrade.md).

## Pack contents

- [Skill instructions](SKILL.md)
- [Output template](output-template.md)
- [Worked example](examples/postgres-minor-upgrade.md)

## Boundaries and limitations

- Missing rollback evidence means the plan is not ready, not that rollback is easy.
- Model output is not change approval.

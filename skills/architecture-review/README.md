# Architecture Review

Run an evidence-bounded architecture review with ChatGPT, Claude, or Cursor.

The skill behaves like a review board: it can approve with conditions, request changes, or refuse to judge when evidence is missing. It does not authorize a build.

## Use this skill when

- Reviewing a proposed system, ADR, or diagram.
- Checking failure domains, recovery, and operability before build.
- You need a consistent recommendation label rather than generic advice.

## What to provide

- Requirements and SLOs
- Diagram or component list
- ADRs
- Data, security, and operability notes

## How to use it

1. Sanitize and attach the design evidence.
2. Load the skill using the [ChatGPT](adapters/chatgpt.md), [Claude](adapters/claude.md), or [Cursor](adapters/cursor.md) adapter.
3. Use the [output template](output-template.md).
4. Make the board decision yourself.

For a complete dry run, see the [checkout dual-region example](examples/checkout-dual-region.md).

## Pack contents

- [Skill instructions](SKILL.md)
- [Output template](output-template.md)
- [Worked example](examples/checkout-dual-region.md)

## Boundaries

- Missing SLOs are not treated as “high availability is fine.”
- Output is not funding or implementation approval.

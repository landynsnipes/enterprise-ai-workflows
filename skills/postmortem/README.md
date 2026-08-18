# Postmortem

Draft a blameless incident review with ChatGPT, Claude, or Cursor using only the evidence you supply.

The skill builds timeline, impact, contributing factors, and corrective actions. It does not publish the review or assign blame.

## Use this skill when

- The incident is over (or stable) and you need a first draft
- You want contributing factors without a fake confirmed cause
- You need action items that stay unassigned when no owner was supplied

## What to provide

- Incident ticket, timeline, alerts
- Mitigation steps and results
- RCA notes if they exist
- Impact numbers only if real

## How to use it

1. Sanitize customer data.
2. Load the skill using the [ChatGPT](adapters/chatgpt.md), [Claude](adapters/claude.md), or [Cursor](adapters/cursor.md) adapter.
3. Use the [output template](output-template.md).
4. Assign owners in your tracker yourself.

For a complete dry run, see the [checkout latency review example](examples/checkout-latency-postmortem.md).

## Pack contents

- [Skill instructions](SKILL.md)
- [Output template](output-template.md)
- [Worked example](examples/checkout-latency-postmortem.md)

## Boundaries

- No blame. No invented impact.
- For mechanism depth, see [root-cause analysis](../root-cause-analysis/).

# Log Investigator

Turn a log dump into a timeline and next step with ChatGPT, Claude, or Cursor.

This skill extracts signal. It does not invent missing lines or declare a root cause from logs alone.

## Use this skill when

- You have a noisy paste and need the sequence of errors
- You need counts and first-seen times for signatures
- You need one next place to look, not a causal essay

## What to provide

- The log excerpt (sanitized)
- Time window and timezone if known
- Related deploy or ticket if it exists
- Which hosts/services the dump covers

## How to use it

1. Redact secrets and customer payloads.
2. Load the skill using the [ChatGPT](adapters/chatgpt.md), [Claude](adapters/claude.md), or [Cursor](adapters/cursor.md) adapter.
3. Use the [output template](output-template.md).
4. Fetch any named next source yourself.

For a complete dry run, see the [ENOSPC restart loop example](examples/enospace-restart-loop.md).

## Pack contents

- [Skill instructions](SKILL.md)
- [Output template](output-template.md)
- [Worked example](examples/enospace-restart-loop.md)

## Boundaries

- Absence from the dump is not health.
- Use [root-cause analysis](../root-cause-analysis/) when you have metrics and changes as well as logs.

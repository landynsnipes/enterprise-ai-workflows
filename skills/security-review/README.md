# Security Review

Review a change or design for security issues using only the evidence you supply.

The skill looks at attack surface, auth, secrets, permissions, data exposure, and supplied dependency signals. It does not exploit systems or approve exceptions.

## Use this skill when

- Reviewing a PR for security-relevant behavior
- Checking config or architecture trust boundaries
- You need findings that cite the diff rather than a generic OWASP dump

## What to provide

- Diff, config, or diagram
- Intended authn/z model if it exists
- Scanner or advisory excerpts if you want dependency claims
- Data classification notes if they exist

## How to use it

1. Sanitize secrets out of the evidence (redact real credentials).
2. Load the skill using the [ChatGPT](adapters/chatgpt.md), [Claude](adapters/claude.md), or [Cursor](adapters/cursor.md) adapter.
3. Use the [output template](output-template.md).
4. Decide merge or exception yourself.

For a complete dry run, see the [admin debug-log example](examples/admin-debug-endpoint.md).

## Pack contents

- [Skill instructions](SKILL.md)
- [Output template](output-template.md)
- [Worked example](examples/admin-debug-endpoint.md)

## Boundaries

- No exploit steps or attack payloads.
- Scanner silence in the evidence is not “no CVEs in the world.”

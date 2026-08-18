# Dependency Upgrade Review

Review a library or runtime upgrade with ChatGPT, Claude, or Cursor using only the evidence you supply.

The skill will not assume a bot PR is safe because tests passed, and will not invent CVEs.

## Use this skill when

- A Dependabot/Renovate PR needs a decision
- You are bumping a major or minor with changelog in hand
- You need conditions (canary, extra tests) rather than a blind merge

## What to provide

- Manifest/lockfile diff
- Changelog or release notes excerpt
- Test/CI results
- Scanner output if you want CVE claims
- How widely the package is used if known

## How to use it

1. Attach sanitized diffs and notes.
2. Load the skill using the [ChatGPT](adapters/chatgpt.md), [Claude](adapters/claude.md), or [Cursor](adapters/cursor.md) adapter.
3. Use the [output template](output-template.md).
4. Merge or hold yourself.

For a complete dry run, see the [payments SDK example](examples/payments-sdk-minor.md).

## Pack contents

- [Skill instructions](SKILL.md)
- [Output template](output-template.md)
- [Worked example](examples/payments-sdk-minor.md)

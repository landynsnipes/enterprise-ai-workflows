# Infrastructure Troubleshooter

Diagnose a host, network, or Kubernetes failure with ChatGPT, Claude, or Cursor using only the evidence you supply.

The skill walks one layer at a time and asks for a single next check. It does not run commands or reboot machines.

## Use this skill when

- A service, VM, container, or network path is down or degraded.
- Someone is about to restart a node without a mechanism.
- You need a Linux, DNS/network, or Kubernetes branch rather than a generic “check everything.”

## What to provide

- The failing behavior and what still works
- Host, path, or cluster identifiers (sanitized)
- Command output, events, or dashboards you already have
- Recent infra changes

## How to use it

1. Collect sanitized evidence.
2. Load the skill using the [ChatGPT](adapters/chatgpt.md), [Claude](adapters/claude.md), or [Cursor](adapters/cursor.md) adapter.
3. Use the [output template](output-template.md).
4. Run at most the named next check yourself.

For a complete dry run, see the [disk-full checkout-api example](examples/checkout-api-disk-full.md).

## Pack contents

- [Skill instructions](SKILL.md)
- [Output template](output-template.md)
- [Worked example](examples/checkout-api-disk-full.md)

## Boundaries

- No live access to your systems.
- Restarts are not diagnoses.

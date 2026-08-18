# Root Cause Analysis

Investigate an outage, regression, or recurring failure with ChatGPT, Claude, or Cursor using only the evidence you supply.

This skill forces an evidence-backed causal chain. It does not declare incidents, restart services, roll back changes, or implement fixes.

## Use this skill when

- An alert, error spike, latency increase, or user report needs a real cause, not a restart.
- A prior investigation stopped at a symptom (CPU, memory, 5xx, timeouts).
- You need a blameless causal write-up before a postmortem or corrective change.
- You need to separate confirmed mechanism from correlation and missing telemetry.

## What to provide

Give the model the smallest useful sanitized set:

- The symptom, start time, affected service or user journey, and current status.
- Relevant alerts, metrics, logs, traces, or profiles for the window.
- Recent deploys, config changes, feature flags, schema changes, or traffic shifts.
- Topology, ownership, or related tickets when they affect blast radius.
- Any containment already tried (restart, scale, rollback) and what happened after.

Remove credentials, tokens, customer data, internal URLs, and sensitive production payloads.

## How to use it

1. Collect and sanitize the evidence above.
2. Load the skill for your tool using the [ChatGPT](adapters/chatgpt.md), [Claude](adapters/claude.md), or [Cursor](adapters/cursor.md) adapter.
3. Ask for the result in the [output template](output-template.md) format.
4. Verify every cited claim against the original telemetry and decide the next action yourself.

For a complete dry run, see the [sanitized checkout-latency example](examples/checkout-latency-rca.md).

## Workflow

1. Name the symptom. Do not treat CPU, restarts, or error rate as the cause.
2. Inventory evidence and unknowns.
3. Build a timeline of observations and changes.
4. List competing hypotheses and test them against supplied evidence.
5. Write a causal chain only for links the evidence supports.
6. Separate root cause, contributing factors, containment, correction, and prevention.
7. Recommend the smallest safe human-owned next action.

## Quality standard

A useful RCA cites sources, labels each material claim as fact, inference, assumption, or unknown, and refuses to confirm a cause from correlation alone. Restarting a process is never the root cause.

## Pack contents

- [Skill instructions](SKILL.md): canonical agent instructions.
- [Output template](output-template.md): the RCA format.
- [Worked example](examples/checkout-latency-rca.md): supplied evidence and a bounded analysis.

## Boundaries and limitations

- This skill analyzes only supplied evidence. Absent metrics, traces, or change history cannot be assumed healthy or faulty.
- Model output is a draft for a human investigator, not authorization to change production or close an incident.
- Use your organization’s incident, change, and communication process for any action.

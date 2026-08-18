# Incident Response

Prepare an active-incident brief with ChatGPT, Claude, or Cursor using only the evidence you supply.

This skill turns alerts, telemetry, changes, and reports into severity, blast radius, containment options, validation, and communication drafts. It does not declare incidents, page anyone, change production, or send updates.

## Use this skill when

- An alert, outage, or user report needs a structured response while the issue is still open.
- You need an engineering view and a factual executive update from the same evidence.
- You need containment and validation options without pretending a restart is the cause.
- You need to separate confirmed impact from untested systems.

## What to provide

- Symptom, start time, current status, and alerts
- Metrics, logs, traces, or sanitized screenshots
- Recent deploys, flags, and config changes
- Topology or dependency list
- Tickets and user reports
- Containment already tried and what happened next

Remove credentials, customer data, internal URLs, and sensitive payloads.

## How to use it

1. Collect and sanitize the evidence above.
2. Load the skill using the [ChatGPT](adapters/chatgpt.md), [Claude](adapters/claude.md), or [Cursor](adapters/cursor.md) adapter.
3. Ask for the result in the [output template](output-template.md) format.
4. Verify citations and take action through your incident process.

For a complete dry run, see the [sanitized checkout-degradation example](examples/checkout-degradation-incident.md).

## Workflow

1. Recommend severity from evidenced impact only.
2. Name affected systems and untested blast radius.
3. Build a timeline.
4. List leading hypotheses and one next check.
5. Offer containment, recovery, and validation as human-owned options.
6. Draft engineering and executive updates with facts only.

## Pack contents

- [Skill instructions](SKILL.md)
- [Output template](output-template.md)
- [Worked example](examples/checkout-degradation-incident.md)

## Boundaries and limitations

- Analyzes only supplied evidence. Absent customer-impact data is not “no impact.”
- Output is a draft, not authorization to communicate or change production.
- For full causal analysis after the incident is stable, use [root-cause analysis](../root-cause-analysis/).

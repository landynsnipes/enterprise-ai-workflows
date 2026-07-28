# CI/CD Failure Triage

An evidence-first workflow for investigating a failed CI/CD pipeline with ChatGPT or Claude.

It helps an engineer turn an unstructured failure into a focused, human-owned next action. It does not rerun jobs, change configuration, deploy software, or create tickets.

## Use this workflow when

- A CI or deployment pipeline has failed and the initial cause is unclear.
- You need to hand off a failure to the likely owning team.
- You need a concise incident update or issue draft based on pipeline evidence.
- You need to distinguish a likely code failure from an environment, dependency, or configuration problem.

## What to provide

Provide the smallest useful set of sanitized evidence:

- Pipeline name, failed job name, time, branch or change reference, and retry history.
- The failing log excerpt, including the command that failed and its error output.
- Relevant code, workflow, dependency, or infrastructure-configuration changes.
- The latest known-good run, if available.
- Service ownership, runbook, or incident context when it materially affects the next action.

Remove credentials, tokens, internal URLs, customer data, and unrelated log lines before sharing.

## How to use it

1. Collect the inputs above and preserve the log lines around the failure.
2. Copy [prompt.md](prompt.md) into ChatGPT or Claude.
3. Paste or attach the sanitized evidence after the prompt.
4. Ask for the result in the [output template](output-template.md) format.
5. Verify the diagnosis against the source pipeline and decide whether to retry, fix, escalate, or communicate.

For a complete dry run, see the [sanitized dependency-install example](examples/private-registry-triage.md).

## Workflow

1. **Establish the failure boundary** — identify the failed job, command, error, and what did not fail.
2. **Classify the evidence** — separate code, test, dependency, configuration, environment, and external-service signals.
3. **Form a bounded hypothesis** — state the most likely category and confidence only from supplied evidence.
4. **Propose the smallest safe action** — recommend a reversible verification, a targeted fix, or an escalation.
5. **Prepare the handoff** — draft an issue or status update with facts, open questions, owner, and next check.

## Pack contents

- [Prompt](prompt.md) — reusable instructions for ChatGPT or Claude.
- [Output template](output-template.md) — a consistent triage result.
- [Worked example](examples/private-registry-triage.md) — supplied evidence and an evidence-bounded outcome.

## Boundaries and limitations

- This workflow analyzes only supplied evidence. It cannot prove an external service, runner, or configuration state without relevant evidence.
- A likely cause is not a confirmed root cause. Keep uncertainty and alternatives visible.
- The human operator retains authority for retries, configuration changes, deployments, incident declarations, and external communication.

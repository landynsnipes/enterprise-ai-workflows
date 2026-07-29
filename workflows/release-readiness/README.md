# Release Readiness

An evidence-first workflow for preparing a release decision brief with ChatGPT or Claude.

This pack helps engineering and release owners turn scattered delivery evidence into a clear, human-owned recommendation: **proceed**, **proceed with conditions**, or **hold**. It does not approve, schedule, deploy, or roll back a release.

## Use this workflow when

- Preparing a production release or change-approval decision.
- Reviewing whether a release candidate has sufficient test and pipeline evidence.
- Identifying unresolved dependencies, operational risks, or rollback gaps.
- Creating a concise handoff for engineering, operations, product, or change-management reviewers.

## What to provide

Provide the smallest useful set of sanitized evidence:

- Release name, version, target environment, planned window, and accountable owner.
- Change summary, linked work items, affected services, and material dependencies.
- Test results, CI/CD status, unresolved failures, and relevant quality signals.
- Deployment plan, validation checks, rollback plan, and rollback trigger.
- Known incidents, defects, feature flags, migrations, operational constraints, and approvals.
- Previous release or latest known-good evidence when it changes the decision.

Remove credentials, tokens, customer data, sensitive production logs, and internal URLs before sharing.

## How to use it

1. Collect and sanitize the release evidence above.
2. Copy [prompt.md](prompt.md) into ChatGPT or Claude.
3. Paste or attach the evidence after the prompt.
4. Ask for the result in the [output template](output-template.md) format.
5. Verify every cited claim and make the release decision through your organization’s accountable process.

For a complete dry run, see the [sanitized billing-service example](examples/billing-service-release.md).

## Workflow

1. **Establish scope** — identify the release, intended change, affected systems, owner, and decision deadline.
2. **Inventory evidence** — summarize tests, pipelines, dependencies, defects, deployment steps, validation, and rollback readiness.
3. **Separate facts from gaps** — cite confirmed evidence and list missing or stale inputs explicitly.
4. **Assess material risk** — evaluate likelihood, impact, detectability, reversibility, and operational preparedness.
5. **Recommend a decision** — choose proceed, proceed with conditions, or hold and explain the evidence behind it.
6. **Define the next checkpoint** — name the owner, required evidence, and smallest action needed before the decision changes.

## Decision standard

- **Proceed** — supplied evidence supports release and no material unresolved condition is visible.
- **Proceed with conditions** — release may proceed only if named, verifiable conditions are satisfied before the relevant checkpoint.
- **Hold** — material evidence is missing, a release-blocking issue is confirmed, or recovery readiness is inadequate.

A recommendation is not authorization. The accountable human or change process makes the final decision.

## Pack contents

- [Prompt](prompt.md) — reusable instructions for ChatGPT or Claude.
- [Output template](output-template.md) — a consistent release-decision brief.
- [Worked example](examples/billing-service-release.md) — supplied evidence and an evidence-bounded recommendation.

## Boundaries and limitations

- This workflow analyzes only supplied evidence and cannot verify live systems, approvals, or pipeline state.
- Missing evidence is not evidence of failure, but it can justify a condition or hold when it prevents a responsible decision.
- Do not use model output as approval to deploy, change production, communicate externally, or bypass established release controls.

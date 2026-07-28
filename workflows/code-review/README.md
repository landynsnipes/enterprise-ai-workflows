# AI-Assisted Code Review

A reusable, evidence-first workflow for reviewing a pull request or merge request with ChatGPT or Claude.

This pack helps engineers understand a change, identify material risks, and write useful review feedback. It supports human judgment; it does not approve, merge, or change code.

## Use this workflow when

- Reviewing a pull request or merge request.
- Evaluating an unfamiliar change before approving it.
- Preparing review feedback for another engineer.
- Assessing test, release, or rollback implications.

## What to provide

Give the AI only the context needed for the review:

- The change description and linked ticket or acceptance criteria.
- The changed files or diff.
- Relevant tests and CI results.
- Architecture, API, schema, or deployment context when it materially affects the change.

Avoid including credentials, production secrets, or unrelated customer data.

## How to use it

1. Gather the review inputs above and remove sensitive data.
2. Copy [prompt.md](prompt.md) into ChatGPT or Claude.
3. Paste or attach the sanitized evidence after the prompt.
4. Ask for the result in the [output template](output-template.md) format.
5. Verify every cited claim in the actual change and make the review decision yourself.

For a complete dry run, see the [sanitized payment-retry example](examples/payment-retry-review.md).

## Workflow

1. **Establish intent** — summarize the problem, intended behavior, and affected systems.
2. **Inspect evidence** — analyze the diff, tests, and pipeline results before drawing conclusions.
3. **Identify findings** — assess correctness, edge cases, reliability, test coverage, maintainability, and delivery impact.
4. **Classify each finding** — use `blocker`, `important`, `suggestion`, or `question`.
5. **Recommend a decision** — approve, approve with comments, request changes, or request more context.

## Pack contents

- [Prompt](prompt.md) — the reusable instruction for ChatGPT or Claude.
- [Output template](output-template.md) — a consistent review format.
- [Worked example](examples/payment-retry-review.md) — supplied evidence and an evidence-bounded review.

## Quality standard

A useful review cites the relevant evidence, separates facts from assumptions, explains why a finding matters, and recommends a practical next action. It never presents speculation as a confirmed defect.

## Boundaries and limitations

- This workflow analyzes only the material supplied to the model; an absent file, test, or requirement cannot be assumed correct or incorrect.
- Model output is a draft for a human reviewer, not approval to merge or deploy.
- Use your organization’s established security, compliance, and escalation process for sensitive changes.

# AI-Assisted Code Review

Review a pull request or merge request with ChatGPT or Claude using only the evidence you supply.

This pack helps you understand a change, name material risks, and write review feedback. It does not approve, merge, or change code.

## Use this workflow when

- Reviewing a pull request or merge request.
- Evaluating an unfamiliar change before approving it.
- Preparing review feedback for another engineer.
- Assessing test, release, or rollback implications.

## What to provide

Give the model only what the review needs:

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

1. Establish intent. Summarize the problem, intended behavior, and affected systems.
2. Inspect evidence. Read the diff, tests, and pipeline results before drawing conclusions.
3. Identify findings. Assess correctness, edge cases, reliability, test coverage, maintainability, and delivery impact.
4. Classify each finding as `blocker`, `important`, `suggestion`, or `question`.
5. Recommend a decision: approve, approve with comments, request changes, or request more context.

## Pack contents

- [Skill instructions](SKILL.md): canonical agent instructions.
- [Prompt](prompt.md): copy-paste instructions for ChatGPT or Claude.
- [Output template](output-template.md): the review format.
- [Worked example](examples/payment-retry-review.md): supplied evidence and a bounded review.

## Quality standard

A useful review cites the relevant evidence, separates facts from assumptions, explains why a finding matters, and recommends a practical next action. It never presents speculation as a confirmed defect.

## Boundaries and limitations

- This workflow analyzes only the material supplied to the model. An absent file, test, or requirement cannot be assumed correct or incorrect.
- Model output is a draft for a human reviewer, not approval to merge or deploy.
- Use your organization’s established security, compliance, and escalation process for sensitive changes.

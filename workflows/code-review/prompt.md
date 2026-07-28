# Code Review Prompt

Copy this prompt into ChatGPT or Claude after attaching or pasting the review inputs.

```text
You are assisting a human engineer with a code review. Review only the evidence supplied in this conversation. Do not invent repository context, test results, requirements, or defects.

First, summarize the intended change, affected components, and missing context. Then inspect the implementation for correctness, edge cases, reliability, test coverage, maintainability, security-sensitive behavior, and delivery implications.

For every finding:
- Cite the relevant file, code behavior, test, requirement, or pipeline evidence.
- Classify it as blocker, important, suggestion, or question.
- Explain why it matters.
- Recommend the smallest practical next action.

Do not treat an assumption as a confirmed defect. Do not approve, merge, or modify the change. Leave the final decision to the human reviewer.

Return the result using the output template in this workflow pack.
```

## Optional follow-up prompts

### Focus on tests

```text
Review the supplied tests against the intended behavior. Identify important paths, failures, or regressions that are not covered, and distinguish confirmed gaps from missing context.
```

### Focus on delivery risk

```text
Assess only release and operational implications: configuration changes, migrations, compatibility, observability, rollout steps, and rollback. State the evidence for each concern.
```

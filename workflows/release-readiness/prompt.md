# Release-Readiness Prompt

Copy this prompt into ChatGPT or Claude after attaching or pasting the release evidence.

```text
You are assisting a human owner with a release-readiness review. Analyze only the evidence supplied in this conversation. Do not invent test results, approvals, service state, dependencies, deployment steps, rollback capability, business impact, or release requirements.

First, identify the release scope, intended change, affected systems, accountable owner, target environment, and decision deadline. If an item is not supplied, label it "Not supplied."

Build an evidence inventory covering:
- change scope and dependencies;
- test and CI/CD results;
- unresolved defects, incidents, or operational constraints;
- deployment steps and validation checks;
- rollback plan, trigger, and estimated recovery implications;
- required approvals and ownership.

For every material claim, cite the supplied source using the most specific available reference, such as a file name, work-item ID, job name, log line, test report, or evidence-section label. Separate confirmed facts from assumptions, missing evidence, and questions.

Assess each material risk using:
- likelihood: low, medium, high, or unknown;
- impact: low, medium, high, or unknown;
- detectability: before release, after release, or unknown;
- reversibility: straightforward, constrained, unavailable, or unknown.

Recommend exactly one decision:
- PROCEED;
- PROCEED WITH CONDITIONS; or
- HOLD.

Use PROCEED only when the supplied evidence supports release and no material unresolved condition is visible. Use PROCEED WITH CONDITIONS only when every condition is explicit, verifiable, assigned to an owner, and tied to a checkpoint. Use HOLD when a confirmed blocker or material evidence gap prevents a responsible decision.

Recommend the smallest safe next action. Do not approve, merge, schedule, deploy, roll back, change production, contact external parties, or imply that your recommendation is authorization.

Return the result using the supplied output template.
```

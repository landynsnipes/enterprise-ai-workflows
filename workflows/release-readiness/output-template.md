# Release-Readiness Output Template

```text
## Release summary
- Release: [Name and version]
- Target: [Environment]
- Window: [Time or "Not supplied"]
- Accountable owner: [Owner or "Not supplied"]
- Decision deadline: [Deadline or "Not supplied"]
- Evidence reviewed: [Specific supplied sources]

## Change and dependency scope
- Intended change: [Evidence-backed summary]
- Affected systems: [Systems or "Not supplied"]
- Material dependencies: [Dependencies or "None confirmed"]

## Readiness evidence

### Tests and pipelines
- [Result, status, and source citation]

### Deployment and validation
- [Step, validation check, owner, and source citation]

### Rollback readiness
- [Plan, trigger, constraints, and source citation]

### Approvals and operations
- [Approval, runbook, monitoring, support, or ownership evidence]

## Material risks
| Risk | Evidence | Likelihood | Impact | Detectability | Reversibility |
|---|---|---|---|---|---|
| [Risk] | [Citation] | [Low/Medium/High/Unknown] | [Low/Medium/High/Unknown] | [Before/After/Unknown] | [Straightforward/Constrained/Unavailable/Unknown] |

## Missing evidence and open questions
- [Missing input, why it matters, and who can supply it]

## Recommendation
**[PROCEED | PROCEED WITH CONDITIONS | HOLD]**

[Evidence-bounded rationale. State uncertainty explicitly.]

## Required conditions
- [Condition, owner, verification evidence, and checkpoint]
- [Write "None" when the recommendation is not conditional.]

## Smallest safe next action
- Owner: [Person or team]
- Action: [Small, reversible next step]
- Evidence required: [What would confirm completion]
- Decision checkpoint: [When the recommendation should be revisited]

## Human decision
[Record the accountable human or change process decision here. AI output is not authorization.]
```

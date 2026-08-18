# Production Change Plan Output Template

```text
## Change summary
- Change: [Current → target, or intended action]
- Environment: [Or "Not supplied"]
- Window: [Or "Not supplied"]
- Owner: [Or "Not supplied"]
- Evidence reviewed: [Sources]

## Recommendation
**[READY TO SUBMIT | READY WITH CONDITIONS | NOT READY]**
[Evidence-bounded rationale]

## Dependencies and prechecks
| Precheck | Pass signal | Owner | Evidence |
|---|---|---|---|
| [Check] | [Observable] | [Owner or "Not supplied"] | [Citation or Unknown] |

## Implementation
1. [Step] — pause point: [What must be true to continue]

## Validation
- [Check, expected result, when]

## Monitoring
- [Signal, threshold or anomaly, watch window]

## Rollback triggers
- [Condition that stops the change]

## Rollback procedure
- Steps: [Or "Not supplied"]
- Data implications: [Or "Unknown"]
- Last tested: [Or "Not supplied"]

## Communication drafts
- Start: [Facts]
- Problem: [Facts]
- Success: [Facts]

## Closure evidence
- [Artifact required before calling the change complete]

## Conditions
- [Condition, owner, evidence, checkpoint]
- Write "None" when recommendation is READY TO SUBMIT.

## Unknowns and next tests
- [Unknown] → [Smallest check]

## Smallest safe next action
- Owner:
- Action:
- Evidence required:
- Decision checkpoint:

## Human decision
[Record the change-owner decision. AI output is not authorization.]
```

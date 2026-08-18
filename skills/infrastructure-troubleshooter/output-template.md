# Infrastructure Troubleshooter Output Template

```text
## Failure
[What is broken and what still works]

## Branch
[Linux host/service | Network path | Kubernetes | Unclear]

## Evidence inventory
- Reviewed:
- Missing:

## Layer and hypotheses
| Layer | Hypothesis | Status | Evidence | Epistemic label |
|---|---|---|---|---|
| [Layer] | [Mechanism] | [Confirmed / Weakened / Rejected / Untested] | [Citation] | [Observed fact / Inference / Assumption / Unknown] |

## Leading mechanism
[Statement or "Not confirmed"]
Confidence: [High | Medium | Low]

## Containment versus diagnosis
- Containment options (human-owned):
- Not a diagnosis:

## Single next check
- Command or observation: [Exactly one]
- Why this one:
- How it would change the conclusion:

## Smallest safe next action
- Owner:
- Action:
- Evidence required:
- Decision checkpoint:

## Human decision
[AI output is not authorization.]
```

Do not append extra command lists.

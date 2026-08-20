# Incident Response Output Template

```text
## Incident snapshot
- Symptom: [User-visible or service-visible failure]
- Status: [Ongoing | Mitigated | Unknown]
- Window: [Start and current time, or "Not supplied"]
- Evidence reviewed: [Sources]

## Severity recommendation
- Suggested severity: [SEV1 | SEV2 | SEV3 | SEV4 | Insufficient evidence]
- Severity confidence: [High | Medium | Low]
- Impact confidence: [High | Medium | Low]
- Cause confidence: [High | Medium | Low]
- Recovery-readiness confidence: [High | Medium | Low]
- Rationale: [Cited impact only. Do not inflate.]

## Affected systems and blast radius
- Confirmed affected: [Systems and evidence]
- Unconfirmed / not tested: [Systems]
- Customer or business impact: [Facts, or "Unknown"]

## Timeline
- [Time] [Event] [Observed fact | Inference] [Source]

## Leading causes
| Hypothesis | Status | Evidence | Epistemic label |
|---|---|---|---|
| [Mechanism] | [Leading / Weakened / Rejected / Untested] | [Citation] | [Observed fact / Inference / Assumption / Unknown] |

Do not present a confirmed root cause unless the mechanism is established. Point to root-cause-analysis when this is a causal write-up rather than active response.

## Containment options
- [Option, expected signal of success, how to reverse it, owner]
- Prefer reversible actions. Restarts are containment, not causes.

## Recovery and validation
- Recovery option: [Human-owned]
- Validation checks: [What would prove the user journey works]
- Monitoring to watch: [Signals from supplied evidence]

## Communication drafts

### Engineering status
[Facts, current action, next check, owner. No blame.]

### Executive update
[Impact in plain language, current status, next update time. No secrets, no speculation presented as fact.]

## Unknowns and next tests
- [Unknown] → [Single smallest check]

## Smallest safe next action
- Owner: [Person or team, or "Not supplied"]
- Action: [Reversible]
- Evidence required: [What would change severity, cause, or recovery]
- Decision checkpoint: [When to revisit]

## Human decision
[Record the incident commander decision here. AI output is not authorization.]
```

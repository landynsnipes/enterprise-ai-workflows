# Root-Cause Analysis Output Template

```text
## Symptom
[User-visible or service-visible failure. Not a hypothesized cause.]

## Evidence inventory
- Reviewed: [Specific supplied sources]
- Missing: [Inputs not supplied and why they matter]

## Timeline
- [Time] [Observed event] [Observed fact | Inference] [Source]

## Hypotheses
| ID | Mechanism | Status | Evidence | Epistemic label |
|---|---|---|---|---|
| H1 | [Testable mechanism] | [Confirmed / Weakened / Rejected / Untested] | [Citation or "None supplied"] | [Observed fact / Inference / Assumption / Unknown] |

## Causal chain
1. [Link] — [Observed fact | Inference | Assumption | Unknown] — [Source]
2. [Link] — [Observed fact | Inference | Assumption | Unknown] — [Source]
3. [Observed symptom] — Observed fact — [Source]

Write "Not established" when any required link is missing.

## Root cause
- Statement: [Affirmative leading condition when confidence is High or Medium. Use "Not confirmed" only when confidence is Low.]
- Confidence: [High | Medium | Low]
- Why this is or is not confirmed: [Evidence-bounded rationale. For Medium, name the unknown that blocks High.]

## Contributing factors
- [Factor, evidence, and why it amplified, enabled, or hid the failure]

## Containment versus correction
- Containment already tried or available: [Facts only, or "None supplied"]
- Corrective action (mechanism): [Smallest human-owned change]
- Prevention: [Detection, review, test, or design change]

## Unknowns and next tests
- [Unknown] → [Single smallest check that would confirm or reject it]

## Smallest safe next action
- Owner: [Person or team, or "Not supplied"]
- Action: [Reversible investigation or human-owned change]
- Evidence required: [What would change the conclusion]
- Decision checkpoint: [When to revisit]

## Human decision
[Record the investigator's decision here. AI output is not authorization.]
```

Omit empty optional bullets, but do not omit unknowns to make the result look complete. Do not label a root cause as confirmed unless the supplied evidence establishes the mechanism.

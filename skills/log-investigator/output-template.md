# Log Investigator Output Template

```text
## Sources and window
- Sources: [What was supplied]
- Window: [Or "Not supplied"]
- Ordering: [As supplied | Unknown]

## Timeline
- [Time] [Signature or event] [Count if known] [Source line/service]

## Signatures
| Signature | Count | First seen | Last seen | Notes |
|---|---|---|---|---|
| [Pattern] | [N or "Unknown"] | [Time] | [Time] | [Fact] |

## Anomalies and correlations
- [What changed relative to the rest of the dump or supplied deploy]

## Interpretations
- [Inference] — rests on [facts]
- Alternatives: [Assumptions / Unknowns]

## Redactions
- [Whether secrets were present and omitted]

## Unknowns and next tests
- [Unknown] → [Single next filter or log source]

## Smallest safe next action
- Owner:
- Action:
- Evidence required:
- Decision checkpoint:

## Human decision
[AI output is not authorization.]
```

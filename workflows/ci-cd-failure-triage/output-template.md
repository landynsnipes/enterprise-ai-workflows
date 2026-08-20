# CI/CD Failure-Triage Output Template

```text
## Failure summary
[Failed job, command, exact error, affected change or environment, and evidence reviewed.]

## Evidence classification
- Code or test signals: [Facts, or "None supplied".]
- Dependency or configuration signals: [Facts, or "None supplied".]
- Environment or external-service signals: [Facts, or "None supplied".]

## Assessment
- Most likely category: [Code | Test | Dependency | Configuration | Environment | External service | Unknown]
- Alternative category: [Second label that also fits, or "None"]
- Confidence: [High | Medium | Low]
- Confirmed facts: [Bullets with evidence.]
- Working hypothesis: [Clearly labeled hypothesis and supporting evidence.]
- Alternatives or missing evidence: [Bullets.]

## Smallest safe next action
[A reversible validation, targeted fix, or escalation. Identify the human owner if known.]

## Handoff or status update draft
[Concise factual update.]

## Human decision
[Record the operator's decision here. AI output is not authorization.]
```

Omit sections that are genuinely not applicable, but do not omit uncertainty merely to make the result shorter. Do not label a root cause as confirmed unless the supplied evidence establishes it.

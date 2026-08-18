# Worked Example: Checkout Latency Postmortem

This fictitious draft uses the same incident family as the RCA and IR examples. Impact numbers not supplied stay Unknown.

## Supplied evidence

### Incident record: `INC-88`

- Window: 2026-08-17 18:12–19:40 UTC
- Mitigated by disabling `order_history_on_checkout` at 19:18 UTC
- p99 returned to ~190ms by 19:28 UTC
- 14 support tickets for slow pay
- SEV2 declared by incident commander at 18:40 UTC
- Restart at 18:38 UTC did not last

### Deploy: `deploy-2026.08.17.14` at 17:48 UTC (`PAY-512`)

### RCA note: `rca-draft.md`

- Leading mechanism: `orders` seq scan on `customer_id` saturating the pool
- Confidence: Medium; no reversal test before flag-off
- Flag-off later matched the hypothesis (p99 recovered)

### What was not supplied

- Revenue lost, SLO burn exact, action owners, due dates

## Example output

## Summary

From 18:12 UTC, checkout confirmation was slow (p99 ~2.4s) with error rate not described as elevated in this record. A 17:48 UTC deploy enabled order history on checkout. A restart at 18:38 did not last. Disabling `order_history_on_checkout` at 19:18 was followed by p99 recovery by 19:28 (`INC-88`, `rca-draft.md`).

## Impact

14 support tickets (`INC-88`). Revenue Unknown. SEV2 declared at 18:40 UTC (Observed fact of declaration, not independent proof of SEV2 criteria).

## Timeline

- 17:48 deploy PAY-512 — `deploy-2026.08.17.14` — Observed fact
- 18:12 degradation start — `INC-88` — Observed fact
- 18:38 restart — `INC-88` — Observed fact
- 18:40 SEV2 declared — `INC-88` — Observed fact
- 19:18 flag disabled — `INC-88` — Observed fact
- 19:28 p99 ~190ms — `INC-88` — Observed fact

## Root cause and contributing factors

- Root cause: Leading mechanism is the PAY-512 query path saturating `orders-db` connections via sequential scan (`rca-draft.md`). Marked Medium in that draft; flag-off recovery is additional supporting Inference, not a pre-change reversal test.
- Contributing factors: 100% flag on deploy; restart used as first containment; query/index review evidence not in this pack.

## What went well

- Flag-off was a reversible mitigation that correlated with recovery (`INC-88`).
- Incident was recorded with times and deploy linkage.

## What went poorly

- Restart was tried before disabling the new feature (`INC-88`).
- Feature shipped at 100% without supplied query-plan evidence (`rca-draft.md`).

## Corrective actions

| Action | Addresses | Owner | Due | Evidence of done |
|---|---|---|---|---|
| Index or equivalent plan for customer_id order-history query | Scan/pool saturation | Unassigned | Not supplied | EXPLAIN without seq scan on prod-like data |
| Default new checkout flags to <100% | Blast radius | Unassigned | Not supplied | Flag policy or rollout evidence |
| Prefer flag-off/rollback over restart when a same-day deploy exists | Containment order | Unassigned | Not supplied | Runbook update |

## Open questions

- Exact revenue and SLO error budget
- Whether the index was applied after mitigation

## Smallest safe next action

- Owner: incident author (not named)
- Action: assign the three corrective actions in the team tracker
- Evidence required: named owners
- Decision checkpoint: postmortem meeting

## Human decision

[Author or meeting decision. AI output is not a published postmortem.]

## Why this is a useful result

Owners stay `Unassigned` because none were supplied. Language stays blameless. Restart is a process lesson, not a cause.

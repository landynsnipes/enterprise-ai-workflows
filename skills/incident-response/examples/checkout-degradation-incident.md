# Worked Example: Checkout Degradation Incident

This fictitious example demonstrates active incident response with limited sanitized evidence. It is not a full root-cause analysis.

## Supplied evidence

### Alert: `slo-checkout-latency`

- Fired 2026-08-17 18:16 UTC
- checkout p99 > 1s for 5 minutes
- Service: `checkout-api`
- Status at 18:55 UTC: still firing

### Symptom report: `incident-ticket.md`

- User journey: checkout payment confirmation
- p99 latency ~2.4s vs ~180ms baseline
- Error rate unchanged at 0.2%
- Support: 14 users reported “Pay now spins”
- Payments still completing, slowly

### Metrics: `metrics-18:10-18:50.txt`

```text
18:10  p99=176ms  cpu=17%  pool_busy=12/100
18:30  p99=2.4s   cpu=72%  pool_busy=95/100  pool_waiters=14
18:38  process restart of checkout-api
18:42  p99=220ms
18:50  p99=2.3s   pool_busy=94/100
```

### Deploy: `deploy-2026.08.17.14`

- Completed 17:48 UTC
- `PAY-512` order history on checkout, flag on 100%

### Topology: `service-map.md`

- `checkout-api` → `orders-db` (primary)
- `checkout-api` → Payment Provider API
- `inventory-api` not on this path

### What was not supplied

- Revenue impact, SLO burn exact count, on-call roster
- Whether Payment Provider latency changed
- Rollback result
- Authorization to notify customers

## Example output

## Incident snapshot

- Symptom: Checkout confirmation is slow (p99 ~2.4s); payments still complete (`incident-ticket.md`).
- Status: Ongoing — alert still firing at 18:55 UTC (`slo-checkout-latency`).
- Window: 18:12 UTC onward (`incident-ticket.md`).
- Evidence reviewed: `slo-checkout-latency`, `incident-ticket.md`, `metrics-18:10-18:50.txt`, `deploy-2026.08.17.14`, `service-map.md`

## Severity recommendation

- Suggested severity: SEV2
- Severity confidence: Medium
- Impact confidence: Medium (14 user reports; revenue Unknown)
- Cause confidence: Medium (leading PAY-512 / pool hypothesis; provider untested)
- Recovery-readiness confidence: Low (rollback not attempted; restart already failed as lasting containment)
- Rationale: User-facing checkout is degraded and 14 users reported it (`incident-ticket.md`). Error rate is not elevated and completions still occur, so this is not evidenced as a full outage. A commander may still choose SEV3 because revenue is Unknown.

## Affected systems and blast radius

- Confirmed affected: `checkout-api` checkout journey (`slo-checkout-latency`, `incident-ticket.md`).
- Unconfirmed / not tested: Payment Provider API latency; `inventory-api` is not on the supplied path (`service-map.md`).
- Customer or business impact: 14 slow-checkout reports; revenue Unknown.

## Timeline

- 17:48 UTC — deploy `2026.08.17.14` with order-history flag at 100% — Observed fact — `deploy-2026.08.17.14`
- 18:16 UTC — latency SLO alert — Observed fact — `slo-checkout-latency`
- 18:38 UTC — restart; brief improvement then return — Observed fact — `metrics-18:10-18:50.txt`

## Leading causes

| Hypothesis | Status | Evidence | Epistemic label |
|---|---|---|---|
| New checkout query / DB pool saturation after PAY-512 | Leading | Deploy then pool_busy 95/100 and p99 2.4s; restart did not last | Inference |
| Payment provider slowness | Untested | No provider metrics supplied; error rate unchanged | Unknown |
| Host CPU as independent cause | Weakened | Restart recovered only ~4 minutes | Observed fact |

Confirmed root cause: not established. Use root-cause-analysis for the mechanism write-up.

## Containment options

- Disable `order_history_on_checkout` or roll back `2026.08.17.14` through change process — success signal: p99 near 180ms and pool_busy drop; reverse by re-enabling the flag — owner: Payments Platform (not named).
- Another process restart is available but already failed as lasting containment (`metrics-18:10-18:50.txt`).

## Recovery and validation

- Recovery option: human-owned flag-off or rollback, not another restart as the plan.
- Validation checks: complete one checkout in production-like path; p99 < 1s for 15 minutes; pool waiters = 0.
- Monitoring to watch: checkout p99, pool_busy, error rate.

## Communication drafts

### Engineering status

checkout-api p99 is ~2.4s since ~18:12 UTC; error rate unchanged. Deploy `2026.08.17.14` preceded the alert. Restart at 18:38 was temporary. Leading hypothesis is pool saturation after PAY-512. Next: decide flag-off vs rollback. Do not treat restart as the fix.

### Executive update

Checkout is slow but still completing. We are investigating a change from 17:48 UTC. Customer reports are in the tens, not an evidenced site-wide outage. Next update after the containment decision.

## Unknowns and next tests

- Whether flag-off restores p99 → human-owned disable of `order_history_on_checkout`
- Payment provider contribution → one provider-latency metric for the same window

## Smallest safe next action

- Owner: incident commander / Payments Platform
- Action: decide flag-off or rollback; do not restart again as the primary plan
- Evidence required: p99 and pool_busy after containment
- Decision checkpoint: 15 minutes after containment, or immediately if error rate rises

## Human decision

[Record the incident commander decision here. AI output is not authorization.]

## Why this is a useful result

Severity is not inflated to a total outage. Restart is containment that already failed. Executive text stays factual and does not send itself.

# Worked Example: Checkout Latency After Deploy

This fictitious example demonstrates the skill with deliberately limited, sanitized evidence. Names, identifiers, and values are placeholders. The incorrect investigation would stop at “CPU is high, restart the service.”

## Supplied evidence

### Symptom report: `incident-ticket.md`

- User journey: checkout payment confirmation
- Start: 2026-08-17 18:12 UTC
- Observation: p99 checkout latency rose from about 180ms to 2.4s
- Error rate: unchanged at 0.2%
- Status at 18:55 UTC: still degraded

### Alert: `slo-checkout-latency`

- Fired 2026-08-17 18:16 UTC
- Condition: checkout p99 > 1s for 5 minutes
- Service: `checkout-api`

### Metrics excerpt: `metrics-18:10-18:50.txt`

```text
18:10  checkout p99=176ms  cpu=17%  pool_busy=12/100  db_query_p95=22ms
18:15  checkout p99=410ms  cpu=29%  pool_busy=38/100  db_query_p95=180ms
18:20  checkout p99=1.9s   cpu=61%  pool_busy=81/100  db_query_p95=720ms
18:30  checkout p99=2.4s   cpu=72%  pool_busy=95/100  pool_waiters=14  db_query_p95=840ms
18:38  process restart of checkout-api (operator)
18:42  checkout p99=220ms  cpu=19%  pool_busy=18/100
18:46  checkout p99=1.7s   cpu=58%  pool_busy=77/100
18:50  checkout p99=2.3s   cpu=70%  pool_busy=94/100  pool_waiters=11
```

### Deploy record: `deploy-2026.08.17.14`

- Service: `checkout-api`
- Completed: 2026-08-17 17:48 UTC
- Change: `PAY-512` “load recent order history during checkout”
- Flag: `order_history_on_checkout`, enabled for 100% in production at deploy time
- Previous version: `2026.08.17.09`, no latency alerts after that release

### Change excerpt: `src/checkout/order-history.ts`

```ts
export async function loadRecentOrders(customerId: string): Promise<Order[]> {
  return db.query(
    "SELECT id, status, total_cents FROM orders WHERE customer_id = $1 ORDER BY created_at DESC LIMIT 20",
    [customerId],
  );
}
```

### Database evidence: `slow-query-18:28.log`

```text
duration: 842ms  query: SELECT id, status, total_cents FROM orders WHERE customer_id = $1 ORDER BY created_at DESC LIMIT 20
plan: Seq Scan on orders  Filter: (customer_id = 'cust_example')  rows=20  scanned=4,200,000
```

### Schema note: `schema-orders.md`

- Table `orders` has primary key `id` and index `orders_created_at_idx` on `created_at`.
- No index on `customer_id` is listed.

### What was not supplied

- EXPLAIN from staging or a query review in the merge request
- Application traces spanning the new query
- Table size growth history
- Lock-wait or autovacuum metrics
- Whether a rollback of `2026.08.17.14` was attempted

## Example output

## Symptom

Checkout payment confirmation p99 latency rose from about 180ms to 2.4s starting 18:12 UTC, while error rate stayed at 0.2% (`incident-ticket.md`, `slo-checkout-latency`).

## Evidence inventory

- Reviewed: `incident-ticket.md`, `slo-checkout-latency`, `metrics-18:10-18:50.txt`, `deploy-2026.08.17.14`, `src/checkout/order-history.ts`, `slow-query-18:28.log`, `schema-orders.md`
- Missing: query-review or EXPLAIN from the change, traces, rollback result, lock-wait and autovacuum metrics, table-growth history

## Timeline

- 17:48 UTC — `checkout-api` `2026.08.17.14` deployed with `order_history_on_checkout` enabled at 100% — Observed fact — `deploy-2026.08.17.14`
- 18:12–18:16 UTC — checkout p99 and latency SLO alert begin rising — Observed fact — `incident-ticket.md`, `slo-checkout-latency`
- 18:20–18:30 UTC — CPU, DB query p95, pool busy, and pool waiters rise together — Observed fact — `metrics-18:10-18:50.txt`
- 18:28 UTC — supplied slow query is a sequential scan of `orders` on `customer_id` taking 842ms — Observed fact — `slow-query-18:28.log`
- 18:38 UTC — operator restarted `checkout-api` — Observed fact — `metrics-18:10-18:50.txt`
- 18:42 UTC — latency and pool usage dropped, then returned to the degraded state by 18:46–18:50 — Observed fact — `metrics-18:10-18:50.txt`

## Hypotheses

| ID | Mechanism | Status | Evidence | Epistemic label |
|---|---|---|---|---|
| H1 | Host or process health requires restart (CPU as cause) | Rejected | Restart at 18:38 produced a four-minute improvement, then the same latency, CPU, and pool saturation returned (`metrics-18:10-18:50.txt`). Error rate did not spike (`incident-ticket.md`). | Observed fact |
| H2 | New checkout query sequentially scans `orders` by `customer_id`, holding connections and driving p99 latency | Confirmed as leading mechanism | Query added in `order-history.ts`; no `customer_id` index in `schema-orders.md`; 842ms Seq Scan in `slow-query-18:28.log`; db_query_p95, pool_busy, and checkout p99 rise together after deploy. | Inference resting on those facts |
| H3 | Unrelated database lock contention or autovacuum | Untested | No lock-wait or autovacuum evidence was supplied. Does not explain the Seq Scan plan. | Unknown |
| H4 | Traffic surge independent of the deploy | Weakened | Metrics start rising after 17:48 deploy; no traffic-volume evidence was supplied, so a surge is not disproven, but it is not required to explain the scan. | Inference |

## Causal chain

1. Deploy `2026.08.17.14` enabled `loadRecentOrders` on the checkout path — Observed fact — `deploy-2026.08.17.14`, `order-history.ts`
2. `orders` has no `customer_id` index, so the new query performs a sequential scan — Observed fact — `schema-orders.md`, `slow-query-18:28.log`
3. Query duration around 840ms holds checkout-api database pool connections — Inference — `slow-query-18:28.log`, `metrics-18:10-18:50.txt` (`pool_busy=95/100`, `pool_waiters`)
4. Checkout p99 latency rises to 2.4s; CPU rises as a consequence of scanning, not as an independent cause — Inference — `metrics-18:10-18:50.txt`, `incident-ticket.md`

## Root cause

- Statement: The checkout path added in `PAY-512` queries `orders` by `customer_id` with no supporting index, causing sequential scans that saturate the database connection pool and inflate checkout latency.
- Confidence: Medium
- Why this is or is not confirmed: The query, missing index, sequential-scan plan, and post-deploy pool/latency correlation are directly supplied. Traces tying individual checkout requests to this query, and a reversal test (rollback or index), were not supplied, so the mechanism is leading rather than High-confidence confirmed. Restart is rejected as a cause.

## Contributing factors

- `order_history_on_checkout` was enabled at 100% on deploy, so there was no staged exposure (`deploy-2026.08.17.14`) — Observed fact
- No query-review or EXPLAIN evidence was supplied for `PAY-512` — Unknown whether review occurred
- Operator restart temporarily hid the mechanism by draining the pool, which can encourage treating CPU as the cause — Observed fact — `metrics-18:10-18:50.txt`

## Containment versus correction

- Containment already tried or available: Process restart of `checkout-api` at 18:38; symptom returned within minutes (`metrics-18:10-18:50.txt`). Rollback was not supplied as attempted.
- Corrective action (mechanism): Human-owned schema change to add an index that supports `WHERE customer_id = $1 ORDER BY created_at DESC`, or disable `order_history_on_checkout` until that exists. Do not treat another restart as the fix.
- Prevention: Require EXPLAIN or index evidence for new production queries in review; add a staging check that this query does not sequential-scan `orders`; alert on pool waiters, not only CPU.

## Unknowns and next tests

- Whether this query is on the p99 checkout trace → inspect one slow checkout trace for `loadRecentOrders` / the SQL text
- Whether rollback of `2026.08.17.14` restores p99 → human-owned flag off or rollback in a change window
- Whether lock waits contribute in addition to the seq scan → sample `pg_stat_activity` / wait events during the window

## Smallest safe next action

- Owner: Payments Platform / database owner (not supplied as a named person)
- Action: Confirm one live slow checkout trace includes this SQL, then decide between disabling `order_history_on_checkout` and adding the supporting index through the normal change process
- Evidence required: a trace or `pg_stat_statements` sample tying checkout latency to this query, plus a reversal result after flag-off or index
- Decision checkpoint: after that single confirmation, before any further restarts

## Human decision

[Record the investigator's decision here. AI output is not authorization.]

## Why this is a useful result

CPU and the restart are treated as observations. The causal chain is tied to a supplied query, schema, slow-query plan, and post-deploy pool saturation. Root cause is not marked High because a reversal test was not supplied.

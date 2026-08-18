# Worked Example: PostgreSQL 16.4 to 16.7

This fictitious example plans a minor database upgrade with incomplete rollback-test evidence.

## Supplied evidence

### Change request: `CHG-2041`

- Upgrade `orders-db` PostgreSQL 16.4 → 16.7
- Environment: production
- Window: 2026-08-24 02:00–04:00 UTC
- Owner: Data Platform lead
- Reason: vendor minor release; includes planner fixes
- App: `checkout-api` uses this primary; read replica `orders-db-replica` exists

### Current state: `db-inventory.md`

- Engine: PostgreSQL 16.4
- Size: 1.8 TB data directory (operator-reported)
- Replication: streaming replica, lag typically < 1s (no lag graph supplied)
- Last backup: nightly logical dump completed 2026-08-16 03:12 UTC (`backup-status.txt`)
- PITR: WAL archiving enabled; last restore drill “not recorded this quarter”

### App constraints: `checkout-api-runbook.md`

- Requires PostgreSQL 16.x
- Connection pool 100; statement timeout 5s
- Feature freeze during the window requested by Payments Platform

### Staging evidence: `staging-upgrade-notes.md`

- Staging upgraded 16.4 → 16.7 on 2026-08-10
- Extension `pg_stat_statements` remained enabled
- App smoke tests passed
- Staging data size is not production-like (80 GB)

### What was not supplied

- Vendor release notes excerpt or CVE list
- Replica-promotion drill timestamp
- Exact upgrade command or config-file diff
- On-call coverage names
- RPO/RTO targets

## Example output

## Change summary

- Change: `orders-db` PostgreSQL 16.4 → 16.7 (`CHG-2041`)
- Environment: production
- Window: 2026-08-24 02:00–04:00 UTC
- Owner: Data Platform lead
- Evidence reviewed: `CHG-2041`, `db-inventory.md`, `backup-status.txt`, `checkout-api-runbook.md`, `staging-upgrade-notes.md`

## Recommendation

**READY WITH CONDITIONS**

Staging upgrade succeeded on a much smaller dataset. WAL archiving is enabled, but a restore or replica-promotion drill this quarter was not supplied. Submitting without those conditions would treat untested recovery as proven.

## Dependencies and prechecks

| Precheck | Pass signal | Owner | Evidence |
|---|---|---|---|
| Backup newer than 24h before window | Successful backup timestamp | Data Platform | Last dump 2026-08-16 — will be stale by 08-24 unless another runs. Unknown unless scheduled. |
| Replica caught up | Lag < agreed threshold | Data Platform | Typical lag < 1s claimed; no graph. Assumption. |
| checkout-api 16.x compatible | Staging smoke passed | Payments Platform | `staging-upgrade-notes.md` Observed fact for staging only |
| WAL restore or promotion drill | Documented restore time | Data Platform | “Not recorded this quarter” — Unknown |

## Implementation

1. Freeze writes or confirm maintenance mode with Payments Platform — pause: no checkout deploy in window (`checkout-api-runbook.md`).
2. Confirm backup and replica lag immediately before upgrade — pause: backup timestamp after 08-23 02:00 UTC and lag check recorded.
3. Upgrade primary using the team’s 16.4→16.7 procedure (exact commands not supplied) — pause: engine reports 16.7.
4. Validate checkout and replication — pause: see Validation.

## Validation

- `SELECT version()` shows 16.7
- Replica streaming and lag acceptable
- checkout-api smoke: payment confirmation path
- Slow-query and error rate vs pre-window baseline (baseline values not supplied — capture before start)

## Monitoring

- Replication lag, checkout p99, error rate, connection errors, disk on data directory
- Watch through window plus 2 hours (duration is a plan assumption)

## Rollback triggers

- Upgrade does not complete with 45 minutes left in window (time budget Inference)
- checkout error rate rises vs pre-window (threshold Unknown — set before start)
- Replica broken and not restorable within remaining window
- Data directory disk risk (no disk evidence supplied — check in precheck)

## Rollback procedure

- Steps: Not supplied. Staging notes do not document downgrade 16.7 → 16.4.
- Data implications: Unknown whether a binary downgrade is supported; may require replica failover or restore.
- Last tested: restore drill not recorded this quarter (`db-inventory.md`)

## Communication drafts

- Start: Production `orders-db` minor upgrade 16.4 to 16.7 starting 02:00 UTC. Checkout in maintenance posture per Payments freeze.
- Problem: Upgrade paused or rolled back; checkout status [to be filled from live facts].
- Success: `orders-db` on 16.7; checkout smoke passed; replica streaming.

## Closure evidence

- Version output, backup timestamp used, replica lag after, checkout smoke result, any trigger that fired, and whether rollback was used

## Conditions

- Record a restore or replica-promotion drill result, or an explicit accepted risk by the change owner, before execution
- Take a backup inside 24 hours of the window
- Capture pre-window checkout error rate and p99 as rollback-trigger baselines
- Write the actual upgrade and downgrade/failover steps from the team runbook (not supplied here)

## Unknowns and next tests

- Binary downgrade support 16.7 → 16.4 → vendor notes or staging downgrade test
- Production upgrade duration at 1.8 TB → time a staging-sized upgrade does not answer this; use replica rebuild estimate or prior prod minor upgrade if any exists (none supplied)

## Smallest safe next action

- Owner: Data Platform lead
- Action: attach restore-drill evidence or documented owner acceptance, and schedule a pre-window backup
- Evidence required: drill timestamp or signed condition; backup job ID
- Decision checkpoint: before 2026-08-24 02:00 UTC

## Human decision

[Record the change-owner decision. AI output is not authorization.]

## Why this is a useful result

The plan does not treat a staging 80 GB upgrade as proof of 1.8 TB production rollback. `READY WITH CONDITIONS` is forced by missing restore-drill evidence.

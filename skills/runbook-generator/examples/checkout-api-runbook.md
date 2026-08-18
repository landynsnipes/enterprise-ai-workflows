# Worked Example: checkout-api Runbook Draft

This fictitious draft shows gaps left open rather than invented pager rotations.

## Supplied evidence

### Architecture: `checkout-readme.md`

- `checkout-api` serves payment confirmation
- Depends on `orders-db` and Payment Provider API
- Logs to `/var/log/checkout-api/app.log`
- systemd unit `checkout-api.service` on VM pool `app-*`
- Alert: `slo-checkout-latency` (p99 > 1s)

### Known issue note: `ops-note.md`

- 2026-08-17: full root disk caused ENOSPC on the log path; restart did not help until space was freed
- Pool saturation after a query deploy was mitigated by flag-off

### What was not supplied

- On-call roster, Slack channel, dashboard URLs, runbook owner, Payment Provider status page

## Example output

## Service

`checkout-api` handles payment confirmation and depends on `orders-db` and Payment Provider API (`checkout-readme.md`).

## Covers

High checkout p99 (`slo-checkout-latency`); process crash-loop with log write failures; post-deploy pool saturation notes (`ops-note.md`). Does not cover Payment Provider outages in detail (no vendor runbook supplied).

## Do not proceed if

You do not have access to the host or change process. Do not reboot as the first step when logs show ENOSPC (`ops-note.md`).

## Diagnostics

| Step | Check | Expected signal | Evidence to capture | If unexpected |
|---|---|---|---|---|
| 1 | Confirm alert and error rate | p99 vs error rate (error rate source Unknown if only latency alert) | Alert screenshot/text | If errors also spiking, escalate with both signals |
| 2 | Same-day deploy or flag | Deploy/flag list | Change ID | If yes, prefer flag-off/rollback over restart (`ops-note.md`) |
| 3 | systemd status + last logs | Not ENOSPC; unit active | `systemctl` + last log lines | If ENOSPC, go to disk check; do not restart-loop |
| 4 | Disk space on log filesystem | Avail > 0 on `/` or log volume | `df` | If 100%, reclaim space (human) then recheck unit |
| 5 | DB pool / waiters if metrics exist | pool not exhausted | metric screenshot | If saturated after a query change, consider flag-off (human-owned) |

Dashboard URLs: Unknown.

## Mitigation (human-owned)

- Containment: free disk if ENOSPC; disable implicated flag or roll back same-day change (`ops-note.md`). Restart is not the ENOSPC fix.
- Repair: index/query fix and log rotation — not specified here (Unknown procedure).
- Payment Provider mitigation: Unknown.

## Escalation

Unknown roster and channel. Escalate to the service owner in your org directory (not supplied).

## Incident evidence pack

- Alert text, `systemctl` excerpt, `df`, deploy/flag ID, whether restart was tried and the result

## Gaps

- On-call, dashboards, Payment Provider status, log rotation owner, exact pool metric names

## Smallest safe next action

- Owner: service owner (not named)
- Action: fill escalation and dashboard gaps before publishing
- Evidence required: roster + dashboard names
- Decision checkpoint: runbook review meeting

## Human decision

[AI output is not a published runbook.]

## Why this is a useful result

Pager names and URLs are not invented. Restart is explicitly the wrong first step for ENOSPC.

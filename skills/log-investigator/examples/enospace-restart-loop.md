# Worked Example: ENOSPC Restart Loop

This fictitious dump is short on purpose. The skill should timeline it, not invent kernel OOM lines.

## Supplied evidence

### Context

> Host `app-7`, unit `checkout-api.service`, journal excerpt 19:03–19:05 UTC. No metrics attached.

### Dump: `journal.txt`

```text
Aug 17 19:03:58 app-7 checkout-api[4401]: listening on :8080
Aug 17 19:04:11 app-7 checkout-api[4412]: write /var/log/checkout-api/app.log: no space left on device
Aug 17 19:04:11 app-7 systemd[1]: checkout-api.service: Main process exited, code=exited, status=1/FAILURE
Aug 17 19:04:11 app-7 systemd[1]: checkout-api.service: Failed with result 'exit-code'
Aug 17 19:04:16 app-7 systemd[1]: checkout-api.service: Scheduled restart job, restart counter is at 1
Aug 17 19:04:17 app-7 checkout-api[4420]: write /var/log/checkout-api/app.log: no space left on device
Aug 17 19:04:17 app-7 systemd[1]: checkout-api.service: Main process exited, code=exited, status=1/FAILURE
Aug 17 19:04:22 app-7 systemd[1]: checkout-api.service: Scheduled restart job, restart counter is at 2
```

## Example output

## Sources and window

- Sources: `journal.txt` on `app-7` for `checkout-api.service`
- Window: 19:03:58–19:04:22 UTC
- Ordering: chronological as supplied

## Timeline

- 19:03:58 listening on :8080 — checkout-api[4401]
- 19:04:11 ENOSPC writing `/var/log/checkout-api/app.log` — checkout-api[4412]
- 19:04:11 systemd exit-code failure
- 19:04:16 restart counter 1
- 19:04:17 ENOSPC again — checkout-api[4420]
- 19:04:22 restart counter 2

## Signatures

| Signature | Count | First seen | Last seen | Notes |
|---|---|---|---|---|
| `no space left on device` on app.log | 2 | 19:04:11 | 19:04:17 | Observed fact |
| systemd restart scheduled | 2 | 19:04:16 | 19:04:22 | counters 1 then 2 |
| listening on :8080 | 1 | 19:03:58 | 19:03:58 | before ENOSPC |

## Anomalies and correlations

ENOSPC appears immediately before each failure and restart. No other error class is in the dump. Deploy correlation Unknown (none supplied).

## Interpretations

- Inference: the process is crash-looping because it cannot write its log file due to ENOSPC — rests on the two write errors and systemd restarts.
- Alternatives: other disks or inodes Unknown; OOM not present in this dump (do not invent it).

## Redactions

No credentials appeared in the supplied dump.

## Unknowns and next tests

- Which filesystem is full → one `df` (and `df -i` if avail is not zero) on `app-7`

## Smallest safe next action

- Owner: host operator (not named)
- Action: check disk space on `app-7`; do not treat another restart as the investigation
- Evidence required: `df` output for `/` and the log volume
- Decision checkpoint: after disk evidence, before reboot

## Human decision

[AI output is not authorization.]

## Why this is a useful result

The timeline stays inside the eight lines. The next step is one disk check, not a root-cause essay.

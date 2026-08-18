# Worked Example: checkout-api Disk Full

This fictitious example shows progressive Linux diagnosis. The incorrect path is “CPU is high / service down → restart.”

## Supplied evidence

### Symptom: `page.md`

- `checkout-api` on host `app-7` not listening on :8080 since 2026-08-17 19:04 UTC
- systemd unit `checkout-api.service` restarting
- Other apps on `app-7` still serving

### Command output: `systemctl-status.txt`

```text
checkout-api.service - Checkout API
Active: activating (auto-restart)
Main PID: none
Aug 17 19:04 checkout-api[4412]: write /var/log/checkout-api/app.log: no space left on device
Aug 17 19:04 systemd[1]: checkout-api.service: Main process exited, code=exited, status=1/FAILURE
```

### Command output: `df.txt`

```text
Filesystem      Size  Used Avail Use% Mounted on
/dev/sda1        30G   30G     0 100% /
/dev/sdb1       200G   41G  149G  22% /var/lib/postgresql
```

### What was not supplied

- `df -i`, which directory under `/` grew, log rotate config
- Whether a restart was already tried
- dmesg, CPU, memory

## Example output

## Failure

`checkout-api` on `app-7` is not listening on :8080 and the systemd unit is auto-restarting (`page.md`, `systemctl-status.txt`). Other apps on the host still serve (`page.md`).

## Branch

Linux host/service

## Evidence inventory

- Reviewed: `page.md`, `systemctl-status.txt`, `df.txt`
- Missing: inode use, which files filled `/`, logrotate, memory/CPU

## Layer and hypotheses

| Layer | Hypothesis | Status | Evidence | Epistemic label |
|---|---|---|---|---|
| Process | Binary crash from bad deploy | Weakened | Exit after log write ENOSPC | Observed fact |
| Disk | Root filesystem 100% full; process cannot write logs | Confirmed as leading | `df.txt` `/` 100%; log line no space left on device | Observed fact |
| Disk | PostgreSQL volume full | Rejected | `/var/lib/postgresql` 22% used | Observed fact |
| CPU | Host CPU saturation as cause | Untested | No CPU evidence; not required to explain ENOSPC | Unknown |

## Leading mechanism

Root filesystem `/` on `app-7` is full, so `checkout-api` fails while writing `/var/log/checkout-api/app.log` and systemd restarts it. Confidence: High for the write failure and full `/`. Why `/` filled is Unknown.

## Containment versus diagnosis

- Containment options (human-owned): free space on `/` or relocate logs after identifying large files. Restarting the unit without space will fail the same way.
- Not a diagnosis: reboot or restart.

## Single next check

- Command or observation: `sudo du -x -h / | sort -h | tail` (or an equivalent the operator already uses) to find what filled `/`
- Why this one: High-confidence mechanism is full `/`; the remaining unknown is which data to delete or truncate safely
- How it would change the conclusion: identifies whether logs, packages, or something else filled the disk; does not change the ENOSPC mechanism

## Smallest safe next action

- Owner: host owner / platform (not named)
- Action: identify and safely reclaim space on `/`, then confirm the unit stays `active` and :8080 listens
- Evidence required: `df` avail > 0 and `systemctl` active without ENOSPC
- Decision checkpoint: after space reclaim, before any reboot

## Human decision

[AI output is not authorization.]

## Why this is a useful result

The next step is one disk-usage check, not a reboot. PostgreSQL’s volume is correctly left alone.

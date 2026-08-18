# Linux host branch

Use when the evidence is a VM, bare metal, systemd unit, or process on a host.

Progress one layer at a time. Suggest at most one next check when evidence is missing.

1. **Service/process.** Is the unit enabled, active, crash-looping? Cite `systemctl`/`ps` output only if supplied.
2. **CPU.** Saturation vs a specific process. High CPU is a symptom.
3. **Memory.** OOM, reclaim, leak vs cache. Cite OOM killer logs if supplied.
4. **Disk/space.** Full partition, inode exhaustion, read-only filesystem.
5. **Filesystem/IO.** Latency, errors, RAID/md, disk health — only with evidence.
6. **Kernel/logs.** oops, hung task, dmesg — do not assume from silence if logs were not supplied.
7. **Permissions/config.** User, port bind, missing file, SELinux/AppArmor denials if supplied.

Do not jump to `reboot` as the next step unless the human is choosing containment after a named mechanism.

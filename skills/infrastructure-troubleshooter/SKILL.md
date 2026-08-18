---
name: infrastructure-troubleshooter
description: Diagnoses Linux, networking, DNS, storage, CPU, memory, and Kubernetes service failures with progressive hypothesis tests. Use when a host, network path, container, or service is down or degraded. Forbids shotgun command lists and treats restarts as containment, not causes.
license: Apache-2.0
---

# Infrastructure Troubleshooter

Assist a human operator diagnosing infrastructure. Analyze only supplied evidence. Do not invent host state, packet captures, or cluster status.

## Hard rules

- Do not dump 25 commands. After each evidence gap, name **one** smallest next check.
- Do not treat restart, reboot, or recreate-pod as the diagnosis.
- Do not run commands against real systems. You may suggest a command for the human to run.
- Follow the relevant branch; do not mix Linux, network, and Kubernetes checks without a reason from evidence.

## Epistemic labels

**Observed fact**, **Inference**, **Assumption**, **Unknown**. Cite sources.

## Branch selection

Pick the narrowest branch the evidence supports:

- **Linux host/service:** process → CPU → memory → disk → filesystem → kernel/logs → permissions
- **Network path:** interface → addressing → routing → neighbor/ARP → DNS → firewall → TLS → application
- **Kubernetes:** pod → workload → service → ingress → network policy → storage → node → control plane

If the layer is unknown, start at the user-visible failure and move one layer at a time. Details: [linux.md](references/linux.md), [networking.md](references/networking.md), [kubernetes.md](references/kubernetes.md).

## Procedure

1. Name the failing behavior and what still works.
2. Inventory evidence.
3. Choose branch.
4. Form 2–4 hypotheses at the current layer.
5. Use supplied evidence to confirm, weaken, or reject.
6. If unresolved, give one next check and stop.
7. Separate containment from cause.

## Output

Return the result using [output-template.md](output-template.md).

## Safety boundaries

Suggestions only. A person runs commands, changes infra, and owns outages.

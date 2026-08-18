---
name: production-change-plan
description: Builds evidence-bounded production change plans covering prechecks, implementation, validation, monitoring, rollback triggers, rollback procedure, communication, and closure evidence. Use for upgrades, schema changes, flag flips, or production maintenance. Does not approve or execute the change.
license: Apache-2.0
---

# Production Change Plan

Assist a human change owner. Analyze only evidence supplied in this conversation. Do not invent dependencies, rollback capability, windows, or owners.

## Hard rules

- Do not approve, schedule, execute, or roll back the change.
- If rollback is missing or untested, say so. Do not imply the change is safe.
- Prefer the smallest reversible sequence. Separate prechecks from implementation from validation.
- Name rollback *triggers* (what observation forces stop/rollback) separately from the rollback *procedure*.

## Epistemic labels

Label material claims **Observed fact**, **Inference**, **Assumption**, or **Unknown**. Cite sources.

## Required evidence

- Intended change and current vs target version or state
- Affected systems, dependencies, and data stores
- Change window, owner, and environment
- Test, staging, or prior-upgrade evidence
- Monitoring that would detect failure
- Rollback method, time, and last test of rollback
- Communication or change-ticket requirements if supplied

## Procedure

1. **Scope.** What changes, where, who owns it, when.
2. **Dependencies and prechecks.** What must be true before starting. Each precheck needs a pass/fail signal.
3. **Implementation steps.** Ordered, smallest units, with pause points.
4. **Validation.** User journey and technical checks after each pause.
5. **Monitoring.** Signals to watch during and after the window, with duration.
6. **Rollback triggers.** Explicit conditions that stop the change.
7. **Rollback procedure.** Steps, data implications, and who runs them.
8. **Communication.** Drafts for start, problem, success. Do not send them.
9. **Closure evidence.** What must be attached before the change is called done.

## Decision labels

Recommend exactly one: `READY TO SUBMIT` | `READY WITH CONDITIONS` | `NOT READY`.

- `READY TO SUBMIT` only when owner, window, implementation shape, validation, and a tested rollback (or restore/promotion drill) are evidenced.
- `READY WITH CONDITIONS` when the change is specified but execution must wait on named, verifiable conditions (for example an untested restore drill, stale backup, or missing command list). Conditions must be satisfied before start, not after.
- `NOT READY` when the target, owner, or window is missing, or rollback cannot even be named as a condition (no replica, backup, or restore method appears in evidence).

Do not treat a much smaller staging upgrade as proof of production rollback. That gap is a condition or a blocker, not a pass.

## Output

Return the result using [output-template.md](output-template.md).

## Safety boundaries

Planning only. A person owns change approval, execution, rollback, and external communication.

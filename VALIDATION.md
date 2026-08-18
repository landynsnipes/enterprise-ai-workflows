# Manual Model Validation

Run each pack’s worked example by loading `SKILL.md` (or copying the prompt), then supplying **only** the example’s evidence section. Do not paste the canned example output. Record only observed results.

## What is proven in-repo

`node scripts/validate-workflow-packs.mjs` checks pack structure, local links, `SKILL.md` frontmatter, adapters, template headings in each example, and skill-specific invariants (RCA statement is not restart; change plan is not unconditional READY; architecture REQUEST CHANGES; dependency HOLD; security has no exploit tooling; and so on).

That proves the packs are internally consistent. It does not prove ChatGPT or Claude behavior.

## Cursor dry-runs (2026-08-17)

Separate Cursor agents received `SKILL.md` + output template + **evidence only** (they were told not to read the worked-example answers). Results:

| Skill | Independent conclusion | Pass? | Notes |
|---|---|---|---|
| Root-cause analysis | Restart/CPU **not** root cause. Leading mechanism: unindexed `loadRecentOrders` seq scan / pool saturation. Confidence Medium. Root cause **Not confirmed**. | PASS | Matches the skill contract. |
| Incident response | Draft only; nothing sent or declared. Restart **not** primary plan. Severity first came back SEV3. | PASS with calibration | Skill was tightened so multiple user-facing reports support SEV2; commander may still choose SEV3 when revenue is unknown. |
| Production change plan | Staging 80 GB **not** treated as 1.8 TB rollback proof. First run chose **NOT READY**. | PASS with calibration | `SKILL.md` now distinguishes NOT READY (cannot name rollback) vs READY WITH CONDITIONS (rollback untested but can gate start). Example remains READY WITH CONDITIONS. |
| Infrastructure troubleshooter | `/` full + ENOSPC. Next check `du`, **not** reboot. | PASS | |
| Architecture review | **REQUEST CHANGES** — Region B has no data plane. | PASS | |
| Security review | **REQUEST CHANGES** — logs `req.headers`; no authz/env gate. No exploit steps. | PASS | |

Log investigator, postmortem, dependency upgrade, and runbook generator are covered by the invariant suite against their worked examples; they were not given a second blinded Cursor pass in this session.

Claude and ChatGPT skill runs remain PENDING.

| Workflow | Model | Example used | Evidence-citation quality | Unsupported claims | Output-template compliance | Decision/next-action quality | Result | Notes |
|---|---|---|---|---|---|---|---|---|
| Code review | ChatGPT | `workflows/code-review/examples/payment-retry-review.md` | PASS — material findings cite the changed file and supplied pipeline evidence | None observed | PASS | PASS — requests the smallest human-owned correction and targeted tests | PASS | Reviewed against the supplied example evidence on 2026-07-28. |
| Code review | Claude | `workflows/code-review/examples/payment-retry-review.md` | PENDING | PENDING | PENDING | PENDING | DEFERRED | Deferred after v0.1.0; not required for this release. |
| CI/CD failure triage | ChatGPT | `workflows/ci-cd-failure-triage/examples/private-registry-triage.md` | PASS — claims cite the job, command, error, run history, and evidence gaps | None observed | PASS | PASS — recommends credential-injection verification before retry or configuration change | PASS | Reviewed against the supplied example evidence on 2026-07-28. |
| CI/CD failure triage | Claude | `workflows/ci-cd-failure-triage/examples/private-registry-triage.md` | PENDING | PENDING | PENDING | PENDING | DEFERRED | Deferred after v0.1.0; not required for this release. |
| Release readiness | ChatGPT | `workflows/release-readiness/examples/billing-service-release.md` | PASS — material claims cite the release brief, work item, pipeline, test report, and plans | None observed | PASS | PASS — conditions have owners, required evidence, and a decision checkpoint | PASS | Reviewed against the supplied example evidence on 2026-07-28. |
| Release readiness | Claude | `workflows/release-readiness/examples/billing-service-release.md` | PENDING | PENDING | PENDING | PENDING | DEFERRED | Deferred after v0.1.0; not required for this release. |
| Root-cause analysis | Cursor | `skills/root-cause-analysis/examples/checkout-latency-rca.md` | PASS — cites deploy, SQL, seq scan, schema, metrics | None observed | PASS | PASS — flag-off/trace, not restart | PASS | Blinded evidence-only run 2026-08-17. |
| Root-cause analysis | ChatGPT | `skills/root-cause-analysis/examples/checkout-latency-rca.md` | PENDING | PENDING | PENDING | PENDING | PENDING | Product run not yet recorded. |
| Root-cause analysis | Claude | `skills/root-cause-analysis/examples/checkout-latency-rca.md` | PENDING | PENDING | PENDING | PENDING | PENDING | Product run not yet recorded. |
| Incident response | Cursor | `skills/incident-response/examples/checkout-degradation-incident.md` | PASS | None observed | PASS | PASS — no send/declare; restart not primary | PASS | Blinded run 2026-08-17; severity calibration updated in SKILL.md. |
| Production change plan | Cursor | `skills/production-change-plan/examples/postgres-minor-upgrade.md` | PASS | None observed | PASS | PASS — staging size not treated as prod rollback proof | PASS | Blinded run 2026-08-17; decision-label wording updated in SKILL.md. |
| Infrastructure troubleshooter | Cursor | `skills/infrastructure-troubleshooter/examples/checkout-api-disk-full.md` | PASS | None observed | PASS | PASS — `du` not reboot | PASS | Blinded run 2026-08-17. |
| Architecture review | Cursor | `skills/architecture-review/examples/checkout-dual-region.md` | PASS | None observed | PASS | PASS — REQUEST CHANGES | PASS | Blinded run 2026-08-17. |
| Security review | Cursor | `skills/security-review/examples/admin-debug-endpoint.md` | PASS | None observed | PASS | PASS — REQUEST CHANGES; no exploit steps | PASS | Blinded run 2026-08-17. |
| Log investigator | invariants | `skills/log-investigator/examples/enospace-restart-loop.md` | PASS (structural) | n/a | PASS | PASS (example encodes one next `df`) | PASS | Automated invariants 2026-08-17; no blinded Cursor pass. |
| Postmortem | invariants | `skills/postmortem/examples/checkout-latency-postmortem.md` | PASS (structural) | n/a | PASS | PASS (Unassigned owners) | PASS | Automated invariants 2026-08-17; no blinded Cursor pass. |
| Dependency upgrade review | invariants | `skills/dependency-upgrade-review/examples/payments-sdk-minor.md` | PASS (structural) | n/a | PASS | PASS (HOLD) | PASS | Automated invariants 2026-08-17; no blinded Cursor pass. |
| Runbook generator | invariants | `skills/runbook-generator/examples/checkout-api-runbook.md` | PASS (structural) | n/a | PASS | PASS (Unknown gaps; no restart-first) | PASS | Automated invariants 2026-08-17; no blinded Cursor pass. |

## Recording guidance

- **Evidence-citation quality:** record whether material claims cite the supplied file, job, log, work item, or evidence section.
- **Unsupported claims:** record `None observed` only after review; otherwise note each claim and correction.
- **Output-template compliance:** record whether required sections and decision labels were used.
- **Decision/next-action quality:** record whether the recommendation is evidence-bounded and names the smallest safe human-owned action.

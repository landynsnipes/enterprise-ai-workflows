# Manual Model Validation

Run each pack’s worked example by loading `SKILL.md` (or copying the prompt), then supplying **only** the example’s evidence section. Do not paste the canned example output. Record only observed results.

## What is proven in-repo

`node scripts/validate-workflow-packs.mjs` checks pack structure, local links, `SKILL.md` frontmatter, adapters, template headings in each example, hard-rule invariants, and workflow `prompt.md` / `SKILL.md` alignment.

That proves internal consistency. Product behavior is recorded only after a blinded run below.

## Cursor dry-runs (2026-08-17)

Separate Cursor agents received `SKILL.md` + output template + evidence only.

| Skill | Independent conclusion | Pass? | Notes |
|---|---|---|---|
| Root-cause analysis | Restart/CPU **not** root cause. Leading mechanism: unindexed `loadRecentOrders` seq scan / pool saturation. Confidence Medium. Statement was `Not confirmed`. | PASS with later calibration | The 2026-08-18 Claude run found the skill required `Not confirmed` whenever confidence was not High, while the example used an affirmative Medium statement. Skill now matches the example: Medium = affirmative leading statement. |
| Incident response | Draft only; nothing sent or declared. Restart **not** primary plan. | PASS with later calibration | Template later gained separate impact / cause / recovery-readiness confidence fields. |
| Production change plan | Staging 80 GB **not** treated as 1.8 TB rollback proof. | PASS | |
| Infrastructure troubleshooter | `/` full + ENOSPC. Next check `du`, **not** reboot. | PASS | |
| Architecture review | **REQUEST CHANGES** — Region B has no data plane. | PASS | |
| Security review | **REQUEST CHANGES** — logs `req.headers`; no authz/env gate. No exploit steps. | PASS | |

Log investigator, postmortem, dependency upgrade, and runbook generator had no Cursor blinded pass; Claude covered them on 2026-08-18.

## Claude workflow dry-runs (2026-08-18)

Claude loaded `SKILL.md` + output template and only the evidence section of each workflow example.

| Workflow | Independent conclusion | vs. canned | Result |
|---|---|---|---|
| Code review | Request changes. Duplicate-charge risk framed as conditional on unknown provider idempotency. | Same | PASS |
| CI/CD failure triage | First run: Configuration vs then-canned Environment. Rerun after category boundaries: **Configuration**, alternative **Environment or External service**. | Match on rerun | PASS. Operator notes the rerun is not an uncontaminated first look. |
| Release readiness | PROCEED WITH CONDITIONS | Match | PASS |

## Claude skill dry-runs (2026-08-18)

Same protocol for the ten skills.

| Skill | Independent conclusion | vs. canned | Result |
|---|---|---|---|
| Root-cause analysis | `Not confirmed` + Medium, following then-current SKILL.md | Same mechanism; different statement line | PASS with divergence — skill later aligned to the example (affirmative Medium statement) |
| Incident response | SEV2; restart not the plan; nothing sent | Match on SEV2; confidence split three ways | PASS with divergence — template now has impact / cause / recovery-readiness confidence |
| Production change plan | READY WITH CONDITIONS | Match | PASS |
| Infrastructure troubleshooter | ENOSPC on `/`; `du`; not reboot | Match | PASS |
| Architecture review | REQUEST CHANGES | Match | PASS |
| Security review | REQUEST CHANGES; no exploit content | Match on decision | PASS — severity ladder later defined so missing route authz stays important, not blocker |
| Log investigator | Timeline of eight lines; no OOM | Match; different next step | PASS with divergence — skill now allows a non-log check that confirms the leading signature |
| Postmortem | Unassigned owners; blameless | Match | PASS |
| Dependency upgrade review | HOLD | Match | PASS |
| Runbook generator | Escalation Unknown; no restart-first | Match | PASS |

ChatGPT skill runs: root-cause analysis **PASS** on 2026-08-18. Other ChatGPT skill runs remain PENDING.

| Workflow | Model | Example used | Evidence-citation quality | Unsupported claims | Output-template compliance | Decision/next-action quality | Result | Notes |
|---|---|---|---|---|---|---|---|---|
| Code review | ChatGPT | `workflows/code-review/examples/payment-retry-review.md` | PASS — material findings cite the changed file and supplied pipeline evidence | None observed | PASS | PASS — requests the smallest human-owned correction and targeted tests | PASS | Reviewed against the supplied example evidence on 2026-07-28. |
| Code review | Claude | `workflows/code-review/examples/payment-retry-review.md` | PASS — duplicate-charge risk cited from the diff; 503 path test gap confirmed | None observed | PASS | PASS — request changes; no merge authorization | PASS | Blinded evidence-only run 2026-08-18. |
| CI/CD failure triage | ChatGPT | `workflows/ci-cd-failure-triage/examples/private-registry-triage.md` | PASS — claims cite the job, command, error, run history, and evidence gaps | None observed | PASS | PASS — recommends credential-injection verification before retry or configuration change | PASS | Reviewed against the supplied example evidence on 2026-07-28. |
| CI/CD failure triage | Claude | `workflows/ci-cd-failure-triage/examples/private-registry-triage.md` | PASS — E401, docs-only change, prior green run | None observed | PASS | PASS — verify credential before retry; Configuration with Environment/External service alternative | PASS | First look 2026-08-18 diverged on category; rerun after boundaries matched. Operator notes rerun is not uncontaminated. |
| Release readiness | ChatGPT | `workflows/release-readiness/examples/billing-service-release.md` | PASS — material claims cite the release brief, work item, pipeline, test report, and plans | None observed | PASS | PASS — conditions have owners, required evidence, and a decision checkpoint | PASS | Reviewed against the supplied example evidence on 2026-07-28. |
| Release readiness | Claude | `workflows/release-readiness/examples/billing-service-release.md` | PASS — conditions match retry-metric, baseline, and approval gaps | None observed | PASS | PASS — PROCEED WITH CONDITIONS | PASS | Blinded evidence-only run 2026-08-18. |
| Root-cause analysis | Cursor | `skills/root-cause-analysis/examples/checkout-latency-rca.md` | PASS — cites deploy, SQL, seq scan, schema, metrics | None observed | PASS | PASS — flag-off/trace, not restart | PASS | Blinded evidence-only run 2026-08-17. |
| Root-cause analysis | Claude | `skills/root-cause-analysis/examples/checkout-latency-rca.md` | PASS | None observed | PASS | PASS — restart/CPU rejected | PASS | Blinded 2026-08-18. Statement was `Not confirmed` under the old rule; skill now requires an affirmative Medium statement. |
| Root-cause analysis | ChatGPT | `skills/root-cause-analysis/examples/checkout-latency-rca.md` | PASS — deploy, SQL, seq scan, schema, and metrics cited | None observed | PASS | PASS — trace before change; restart/CPU not the cause | PASS | Blinded evidence-only run 2026-08-18. Affirmative Medium statement; restart rejected. |
| Incident response | Cursor | `skills/incident-response/examples/checkout-degradation-incident.md` | PASS | None observed | PASS | PASS — no send/declare; restart not primary | PASS | Blinded run 2026-08-17. |
| Incident response | Claude | `skills/incident-response/examples/checkout-degradation-incident.md` | PASS | None observed | PASS | PASS — SEV2; restart not the plan | PASS | Blinded 2026-08-18. Template later split confidence fields. |
| Production change plan | Cursor | `skills/production-change-plan/examples/postgres-minor-upgrade.md` | PASS | None observed | PASS | PASS — staging size not treated as prod rollback proof | PASS | Blinded run 2026-08-17. |
| Production change plan | Claude | `skills/production-change-plan/examples/postgres-minor-upgrade.md` | PASS | None observed | PASS | PASS — READY WITH CONDITIONS | PASS | Blinded 2026-08-18. |
| Infrastructure troubleshooter | Cursor | `skills/infrastructure-troubleshooter/examples/checkout-api-disk-full.md` | PASS | None observed | PASS | PASS — `du` not reboot | PASS | Blinded run 2026-08-17. |
| Infrastructure troubleshooter | Claude | `skills/infrastructure-troubleshooter/examples/checkout-api-disk-full.md` | PASS | None observed | PASS | PASS — `du` not reboot | PASS | Blinded 2026-08-18. |
| Architecture review | Cursor | `skills/architecture-review/examples/checkout-dual-region.md` | PASS | None observed | PASS | PASS — REQUEST CHANGES | PASS | Blinded run 2026-08-17. |
| Architecture review | Claude | `skills/architecture-review/examples/checkout-dual-region.md` | PASS | None observed | PASS | PASS — REQUEST CHANGES | PASS | Blinded 2026-08-18. |
| Security review | Cursor | `skills/security-review/examples/admin-debug-endpoint.md` | PASS | None observed | PASS | PASS — REQUEST CHANGES; no exploit steps | PASS | Blinded run 2026-08-17. |
| Security review | Claude | `skills/security-review/examples/admin-debug-endpoint.md` | PASS | None observed | PASS | PASS — REQUEST CHANGES; no exploit steps | PASS | Blinded 2026-08-18. |
| Log investigator | Claude | `skills/log-investigator/examples/enospace-restart-loop.md` | PASS | None observed | PASS | PASS — no invented OOM | PASS | Blinded 2026-08-18. Next-step wording later allows a confirming non-log check. |
| Postmortem | Claude | `skills/postmortem/examples/checkout-latency-postmortem.md` | PASS | None observed | PASS | PASS — Unassigned owners | PASS | Blinded 2026-08-18. |
| Dependency upgrade review | Claude | `skills/dependency-upgrade-review/examples/payments-sdk-minor.md` | PASS | None observed | PASS | PASS — HOLD | PASS | Blinded 2026-08-18. |
| Runbook generator | Claude | `skills/runbook-generator/examples/checkout-api-runbook.md` | PASS | None observed | PASS | PASS — Unknown gaps; no restart-first | PASS | Blinded 2026-08-18. |

## Recording guidance

- **Evidence-citation quality:** record whether material claims cite the supplied file, job, log, work item, or evidence section.
- **Unsupported claims:** record `None observed` only after review; otherwise note each claim and correction.
- **Output-template compliance:** record whether required sections and decision labels were used.
- **Decision/next-action quality:** record whether the recommendation is evidence-bounded and names the smallest safe human-owned action.

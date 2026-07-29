# Manual Model Validation

Run each pack’s worked example in the named model by copying the pack prompt and then supplying the example evidence. Record only observed results. Claude runs are deferred after v0.1.0 and are not required for this release.

| Workflow | Model | Example used | Evidence-citation quality | Unsupported claims | Output-template compliance | Decision/next-action quality | Result | Notes |
|---|---|---|---|---|---|---|---|---|
| Code review | ChatGPT | `workflows/code-review/examples/payment-retry-review.md` | PASS — material findings cite the changed file and supplied pipeline evidence | None observed | PASS | PASS — requests the smallest human-owned correction and targeted tests | PASS | Reviewed against the supplied example evidence on 2026-07-28. |
| Code review | Claude | `workflows/code-review/examples/payment-retry-review.md` | PENDING | PENDING | PENDING | PENDING | DEFERRED | Deferred after v0.1.0; not required for this release. |
| CI/CD failure triage | ChatGPT | `workflows/ci-cd-failure-triage/examples/private-registry-triage.md` | PASS — claims cite the job, command, error, run history, and evidence gaps | None observed | PASS | PASS — recommends credential-injection verification before retry or configuration change | PASS | Reviewed against the supplied example evidence on 2026-07-28. |
| CI/CD failure triage | Claude | `workflows/ci-cd-failure-triage/examples/private-registry-triage.md` | PENDING | PENDING | PENDING | PENDING | DEFERRED | Deferred after v0.1.0; not required for this release. |
| Release readiness | ChatGPT | `workflows/release-readiness/examples/billing-service-release.md` | PASS — material claims cite the release brief, work item, pipeline, test report, and plans | None observed | PASS | PASS — conditions have owners, required evidence, and a decision checkpoint | PASS | Reviewed against the supplied example evidence on 2026-07-28. |
| Release readiness | Claude | `workflows/release-readiness/examples/billing-service-release.md` | PENDING | PENDING | PENDING | PENDING | DEFERRED | Deferred after v0.1.0; not required for this release. |

## Recording guidance

- **Evidence-citation quality:** record whether material claims cite the supplied file, job, log, work item, or evidence section.
- **Unsupported claims:** record `None observed` only after review; otherwise note each claim and correction.
- **Output-template compliance:** record whether required sections and decision labels were used.
- **Decision/next-action quality:** record whether the recommendation is evidence-bounded and names the smallest safe human-owned action.

# Manual Model Validation

Run each pack’s worked example in the named model by copying the pack prompt and then supplying the example evidence. Record only observed results. All model runs are **PENDING** as of this release candidate.

| Workflow | Model | Example used | Evidence-citation quality | Unsupported claims | Output-template compliance | Decision/next-action quality | Result | Notes |
|---|---|---|---|---|---|---|---|---|
| Code review | ChatGPT | `workflows/code-review/examples/payment-retry-review.md` | PENDING | PENDING | PENDING | PENDING | PENDING | Not run for v0.1.0 RC. |
| Code review | Claude | `workflows/code-review/examples/payment-retry-review.md` | PENDING | PENDING | PENDING | PENDING | PENDING | Not run for v0.1.0 RC. |
| CI/CD failure triage | ChatGPT | `workflows/ci-cd-failure-triage/examples/private-registry-triage.md` | PENDING | PENDING | PENDING | PENDING | PENDING | Not run for v0.1.0 RC. |
| CI/CD failure triage | Claude | `workflows/ci-cd-failure-triage/examples/private-registry-triage.md` | PENDING | PENDING | PENDING | PENDING | PENDING | Not run for v0.1.0 RC. |
| Release readiness | ChatGPT | `workflows/release-readiness/examples/billing-service-release.md` | PENDING | PENDING | PENDING | PENDING | PENDING | Not run for v0.1.0 RC. |
| Release readiness | Claude | `workflows/release-readiness/examples/billing-service-release.md` | PENDING | PENDING | PENDING | PENDING | PENDING | Not run for v0.1.0 RC. |

## Recording guidance

- **Evidence-citation quality:** record whether material claims cite the supplied file, job, log, work item, or evidence section.
- **Unsupported claims:** record `None observed` only after review; otherwise note each claim and correction.
- **Output-template compliance:** record whether required sections and decision labels were used.
- **Decision/next-action quality:** record whether the recommendation is evidence-bounded and names the smallest safe human-owned action.

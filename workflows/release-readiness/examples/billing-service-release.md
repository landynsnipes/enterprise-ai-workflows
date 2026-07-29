# Worked Example: Billing-Service Release

This sanitized example demonstrates a release-readiness review using only supplied evidence.

## Supplied evidence

### Release brief: `release-brief.md`

- Release: Billing Service `2026.08.0`
- Target: Production
- Planned window: 2026-08-04 02:00–03:00 UTC
- Accountable owner: Payments Platform lead
- Change: Add bounded retry behavior for transient payment-provider timeouts.
- Affected component: `billing-worker`
- Dependency: Payment Provider API
- Feature flag: `payment_retry_v2`, disabled by default

### Work item: `PAY-418`

- Acceptance criteria require no retry for validation errors.
- Maximum retry count must be two.
- Retry attempts must emit the existing payment-attempt metric.

### Pipeline: `build-1842`

- Unit tests: 486 passed.
- Integration tests: 39 passed.
- Static analysis: passed.
- Container build: passed.
- Staging deployment: passed.
- Post-deployment smoke test: passed.

### Test report: `retry-tests.txt`

- Transient timeout retries at most two times: passed.
- Validation error is not retried: passed.
- Existing payment-attempt metric emitted for initial attempt: passed.
- Metric assertion for retry attempts: not present.

### Deployment plan: `deploy-plan.md`

- Deploy one worker group.
- Run payment smoke test.
- Observe error rate and payment-attempt metric for ten minutes.
- Continue remaining rollout if checks remain within the documented baseline.

### Rollback plan: `rollback.md`

- Disable `payment_retry_v2`.
- If errors persist, redeploy image `2026.07.3`.
- Rollback owner: on-call Payments engineer.
- Rollback trigger: payment error rate exceeds the documented baseline for five minutes.

### Missing evidence

- No test proves that retry attempts emit the payment-attempt metric.
- The numeric error-rate baseline is referenced but not included.

## Example output

## Release summary
- Release: Billing Service `2026.08.0`
- Target: Production
- Window: 2026-08-04 02:00–03:00 UTC
- Accountable owner: Payments Platform lead
- Decision deadline: Not supplied
- Evidence reviewed: `release-brief.md`, `PAY-418`, `build-1842`, `retry-tests.txt`, `deploy-plan.md`, `rollback.md`

## Change and dependency scope
- Intended change: Add at most two retries for transient payment-provider timeouts behind a default-off feature flag (`release-brief.md`, `PAY-418`).
- Affected systems: `billing-worker`; downstream dependency is the Payment Provider API (`release-brief.md`).
- Material dependencies: Payment Provider API availability and the existing payment-attempt metric (`release-brief.md`, `PAY-418`).

## Readiness evidence

### Tests and pipelines
- Pipeline `build-1842` passed 486 unit tests, 39 integration tests, static analysis, container build, staging deployment, and smoke testing.
- The non-retry validation-error case and two-retry maximum passed (`retry-tests.txt`).
- No supplied test verifies metric emission for retry attempts (`retry-tests.txt`).

### Deployment and validation
- The plan uses a one-group rollout, smoke test, and ten-minute observation before continuing (`deploy-plan.md`).

### Rollback readiness
- The feature can be disabled before image rollback; image `2026.07.3` is named as the fallback (`rollback.md`).
- The rollback owner is the on-call Payments engineer (`rollback.md`).

### Approvals and operations
- No approval record or decision deadline was supplied.
- A monitoring baseline is referenced, but its numeric threshold is absent (`deploy-plan.md`, `rollback.md`).

## Material risks
| Risk | Evidence | Likelihood | Impact | Detectability | Reversibility |
|---|---|---|---|---|---|
| Retry attempts may not emit the required metric | Missing assertion in `retry-tests.txt`; requirement in `PAY-418` | Unknown | Medium | After release | Straightforward |
| Rollout decision lacks a supplied numeric monitoring baseline | `deploy-plan.md`, `rollback.md` | Medium | Medium | Before release | Straightforward |

## Missing evidence and open questions
- A test result confirming metric emission for retry attempts; required by the acceptance criteria.
- The numeric error-rate baseline used for rollout and rollback decisions.
- The release approval record and decision deadline.

## Recommendation
**PROCEED WITH CONDITIONS**

The supplied pipeline and behavior tests support the retry logic, and the feature flag plus named image provide reversible controls. Release readiness remains conditional because one acceptance criterion lacks test evidence and the monitoring threshold required for rollout and rollback decisions is not supplied.

## Required conditions
- Payments engineering adds or runs a test confirming that every retry attempt emits the existing metric and records the passing result before deployment.
- The Payments Platform lead attaches the numeric error-rate baseline to the release record before the window.
- The accountable release process records approval before deployment.

## Smallest safe next action
- Owner: Payments engineering
- Action: Add or run the missing retry-metric assertion.
- Evidence required: Passing test name and result linked to `build-1842` or its successor.
- Decision checkpoint: Reassess after all three conditions are recorded.

## Human decision
Not yet recorded. AI output is not authorization.

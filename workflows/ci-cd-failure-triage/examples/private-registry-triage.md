# Worked Example: Private Package Registry Failure

This fictitious example demonstrates the workflow using limited, sanitized pipeline evidence. Names, package names, and identifiers are placeholders.

## Triage inputs

### Pipeline context

> Pipeline: `web-store / verify`
> Job: `unit-tests`
> Change: documentation-only pull request
> Retry history: first attempt only
> Last known-good run: same branch, 35 minutes earlier

### Failed-run log excerpt

```text
$ npm ci
npm error code E401
npm error Unable to authenticate, need: Basic realm="Package Registry"
npm error A complete log is available in: /build/.npm/_logs/example-debug-0.log
Cleaning up project directory and file based variables
ERROR: Job failed: exit code 1
```

### Known-good-run excerpt

```text
$ npm ci
added 842 packages in 18s
$ npm test
Test Suites: 48 passed, 48 total
```

### Change and configuration evidence

> The pull request changes only `docs/contributing.md`. No dependency manifest, CI definition, or registry configuration change was supplied. The job uses a shared runner. No runner status or registry status evidence was supplied.

## Example output

## Failure summary

The `unit-tests` job failed before tests started. `npm ci` returned `E401` and reports that authentication is required by the package registry. The supplied change is documentation-only, and a run on the same branch completed dependency installation 35 minutes earlier.

## Evidence classification

- Code or test signals: The failure occurred during `npm ci`; no test execution or application-code failure is present in the supplied log.
- Dependency or configuration signals: The log reports package-registry authentication failure. No configuration diff was supplied.
- Environment or external-service signals: The job uses a shared runner, but no runner or registry status evidence was supplied.

## Assessment

- Most likely category: Configuration
- Alternative category: Environment or External service (no runner or registry-status evidence was supplied)
- Confidence: Medium
- Confirmed facts:
  - The failing command was `npm ci` and it exited with `E401`.
  - The package registry requested authentication.
  - A run on the same branch installed dependencies successfully 35 minutes earlier.
- Working hypothesis: A CI registry credential or its injection into this job is unavailable or invalid. The authentication error and the absence of code or dependency changes support this hypothesis, but they do not establish whether the cause is an expired credential, runner secret issue, or registry-side change.
- Alternatives or missing evidence:
  - Inspect the CI job’s secret/credential injection metadata without exposing the secret value.
  - Check whether other jobs using the same registry are failing.
  - Check registry service status and recent credential rotation events.

## Smallest safe next action

Have the CI platform or package-registry owner verify that the job received its expected registry credential and check for contemporaneous authentication failures. Do not retry until that check is complete; a retry alone would not distinguish a transient service problem from missing credentials.

## Handoff or status update draft

`web-store / verify` failed before test execution because `npm ci` received an `E401` authentication response from the package registry. The pull request changes documentation only, and the same branch passed dependency installation 35 minutes earlier. Please verify registry credential injection for the shared runner and check for similar failures. No application-code defect is evidenced by the current log.

## Human decision

[Record the operator's decision here. AI output is not authorization.]

## Why this is a useful result

The package-registry authentication error is a confirmed observation. The most likely category is Configuration because the failure is an install-time credential rejection; Environment and External service remain alternatives until runner and registry status are supplied. The cause is intentionally kept as a medium-confidence hypothesis.

# Worked Example: Payments SDK Minor Bump

This fictitious review holds a minor bump when changelog and CVE evidence are missing even though unit tests passed.

## Supplied evidence

### Diff: `package.json`

```json
"payments-sdk": "4.2.1"
```

changed to

```json
"payments-sdk": "4.6.0"
```

### CI: `pipeline-2210`

- Unit tests: passed
- Integration tests: not in pipeline
- No `payments-sdk` changelog attached
- No vulnerability scan attached

### Usage note: `README-payments.md`

- `checkout-api` calls `payments-sdk` `charge()` on the checkout path

## Example output

## Upgrade

- Package: `payments-sdk`
- Current → target: 4.2.1 → 4.6.0 (`package.json`)
- Evidence reviewed: `package.json`, `pipeline-2210`, `README-payments.md`

## Compatibility

Unknown. No changelog or release notes supplied. 4.2 → 4.6 may include breaking behavior; that is Assumption if claimed, so it is not claimed.

## Security signals

Unknown. No scanner or advisory excerpt supplied.

## Test and rollout evidence

Unit tests passed (`pipeline-2210`). Integration tests not in pipeline. Package sits on the checkout charge path (`README-payments.md`). Observed fact: tests that ran are unit only.

## Recommendation

**HOLD**

A checkout-path SDK jump of multiple minors without notes, integration tests, or scanner output is not a responsible merge.

## Conditions

Not applicable until HOLD is cleared. To move to MERGE WITH CONDITIONS, supply changelog for 4.2.1–4.6.0, at least one integration or sandbox charge test, and scanner output or an explicit accepted risk.

## Unknowns and next tests

- Breaking changes in 4.3–4.6 → attach vendor notes
- CVE status → attach scanner for the target version
- Charge behavior → one sandbox charge test

## Smallest safe next action

- Owner: PR author
- Action: attach changelog excerpt and a charge-path test result
- Evidence required: notes + test
- Decision checkpoint: before merge

## Human decision

[Reviewer decision. AI output is not a merge.]

## Why this is a useful result

Passing unit tests are not treated as compatibility or security evidence.

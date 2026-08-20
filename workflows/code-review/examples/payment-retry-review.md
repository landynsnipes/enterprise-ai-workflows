# Worked Example: Payment Retry Change

This fictitious example demonstrates the workflow with deliberately limited evidence. Names, identifiers, and values are sanitized.

## Review inputs

### Change description

> Retry a payment-provider request once when the provider returns a transient `503` response. The goal is to reduce failed checkout attempts during brief provider outages. Do not retry other response statuses.

### Changed file: `src/payments/provider-client.ts`

```ts
export async function charge(request: ChargeRequest): Promise<ChargeResult> {
  const response = await provider.charge(request);

  if (response.status === 503) {
    return provider.charge(request);
  }

  return response;
}
```

### Changed file: `test/payments/provider-client.test.ts`

```ts
it('returns the provider response', async () => {
  mockCharge.mockResolvedValue({ status: 200, id: 'charge_example' });

  await expect(charge(request)).resolves.toEqual({ status: 200, id: 'charge_example' });
});
```

### Pipeline evidence

> Unit test job passed. No integration-test, deployment, or provider-idempotency evidence was supplied.

## Example output

## Summary

The change retries `provider.charge(request)` once after a `503` response. The supplied unit test covers only the non-retry path; the supplied pipeline reports that unit tests passed. No evidence was provided about provider idempotency or integration behavior.

## Findings

### Important items

- The `503` branch sends the same charge request a second time (`src/payments/provider-client.ts`). If the provider processed the first request despite returning `503`, this could create a duplicate charge unless the request carries a provider-supported idempotency key. Confirm the provider’s idempotency behavior and ensure a stable key is sent before enabling the retry.

### Questions

- Is `503` the only transient failure status approved for retry? The change description says yes, but no provider API guidance or acceptance test was supplied.

## Test and delivery considerations

- Add a test that returns `503` first and a successful response second, asserting two calls and the final response.
- Add a test that a non-`503` response is not retried.
- Validate retry behavior against the provider sandbox or integration environment before release; no such evidence was supplied.

## Recommendation

Request changes

## Human decision

[Record the reviewer's decision here. AI output is not authorization.]

## Why this is a useful result

The duplicate-charge risk is a conditional concern based directly on the second request in the diff, not a claim that duplicate charges are occurring. The missing idempotency evidence is explicitly identified as a question for the human reviewer to resolve.

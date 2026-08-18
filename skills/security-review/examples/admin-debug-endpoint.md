# Worked Example: Admin Debug Endpoint

This fictitious review flags a debug endpoint that logs authorization headers. No exploit steps are included.

## Supplied evidence

### Change description

> Add `GET /internal/debug/echo` for staging support to reprint the incoming request headers into application logs.

### Diff: `src/http/debug-echo.ts`

```ts
export function debugEcho(req: Request): void {
  logger.info("debug echo", { headers: req.headers, path: req.path });
}
```

### Router: `src/http/router.ts`

```ts
router.get("/internal/debug/echo", debugEcho);
```

### Tests: `test/http/debug-echo.test.ts`

```ts
it("registers the route", () => {
  expect(router.has("GET", "/internal/debug/echo")).toBe(true);
});
```

### Pipeline

> Unit tests passed. No authz test, secret-scan result, or environment restriction was supplied.

### What was not supplied

- Authentication middleware for `/internal/*`
- Whether the route is compiled into the production image
- Log retention and who can read logs

## Example output

## Scope

Added `GET /internal/debug/echo` that logs request headers (`debug-echo.ts`, `router.ts`).

## Evidence inventory

- Reviewed: change description, `debug-echo.ts`, `router.ts`, `debug-echo.test.ts`, pipeline note
- Missing: authn/z on `/internal`, production compile flags, log access model, secret-scan output

## Findings

### Blockers

- The handler logs `req.headers` (`debug-echo.ts`). Authorization and cookie headers are commonly present on authenticated requests. That is an Observed fact in the diff. Whether production will expose this route is Unknown; treat as a production-capable path until evidenced otherwise. Smallest step: do not log authorization, cookie, or proxy credential headers; restrict the route with the same admin authz as other internal tools; keep it out of production unless an explicit control is evidenced.

### Important items

- Router registers the path with no auth middleware in the supplied diff (`router.ts`). Inference: unauthenticated access is possible unless global middleware (not supplied) applies. Smallest step: show the authz middleware or add it in this change.

### Suggestions

- Add a test that forbidden headers are redacted and that unauthenticated requests are rejected.

### Questions

- Is this compiled only for staging? No environment guard was supplied.
- Who can read `logger.info` output?

## Recommendation

REQUEST CHANGES

## Unknowns

- Global auth middleware → supply the middleware file or a test that 401s anonymous access
- Production inclusion → Dockerfile/build flag evidence

## Smallest safe next action

- Owner: change author
- Action: redact sensitive headers, add authz, and prove the route cannot ship to production without that control
- Evidence required: updated diff and tests
- Decision checkpoint: before merge

## Human decision

[Reviewer decision. AI output is not authorization or an exception grant.]

## Why this is a useful result

The finding cites the log of `req.headers` and missing authz in the supplied router. It does not include an attack procedure.

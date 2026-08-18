# Worked Example: Checkout Dual-Region Proposal

This fictitious review shows `REQUEST CHANGES` when a dual-region claim lacks a data failure domain.

## Supplied evidence

### Requirements: `req.md`

- Checkout available if a single cloud region fails
- RPO 0 for in-flight payments is not required
- RPO 5 minutes for completed orders is required
- p99 checkout 300ms in the primary region (no multi-region latency SLO)

### Diagram: `diagram.md`

- Region A: `checkout-api`, `orders-db` primary
- Region B: `checkout-api` cold, no database shown
- Global DNS to Region A only
- Payment Provider is a single external SaaS (no region specified)

### ADR: `ADR-12-dual-region.md`

- Decision: “Active-passive checkout. Region B receives traffic after DNS change.”
- Status: proposed
- No mention of database replica, backup restore time, or DNS TTL

### What was not supplied

- DNS TTL, failover runbook, restore test, cost model, auth design, observability design

## Example output

## System purpose

Keep checkout available through a single-region cloud failure, with completed-order RPO of 5 minutes (`req.md`).

## Evidence inventory

- Reviewed: `req.md`, `diagram.md`, `ADR-12-dual-region.md`
- Missing: database presence in Region B, replica/backup plan, DNS TTL, failover test, Payment Provider regional posture, observability, auth, cost

## Dimension findings

| Dimension | Assessment | Finding | Evidence | Severity | Epistemic label |
|---|---|---|---|---|---|
| Availability | Gap | Region B has API boxes but no data store; DNS points only at A | `diagram.md` | blocker | Observed fact |
| Recoverability | Gap | RPO 5 min is required; no replica, PITR, or restore-time evidence | `req.md` vs diagram | blocker | Observed fact (requirement) + Unknown (design) |
| Failure domains | Gap | `orders-db` in A is a single domain; Payment Provider is another uncharacterized domain | `diagram.md` | blocker | Observed fact / Unknown |
| Scalability | Unknown | No load or scaling evidence | — | n/a | Unknown |
| Security | Unknown | No trust-boundary evidence | — | n/a | Unknown |
| Observability | Unknown | Not supplied | — | n/a | Unknown |
| Cost | Unknown | Not supplied | — | n/a | Unknown |
| Operational complexity | Gap | Failover is “DNS change” with no TTL or runbook | `ADR-12` | important | Observed fact |
| Vendor lock-in | Unknown | Payment Provider regional options unknown | — | n/a | Unknown |
| Maintainability | Suggestion | ADR is proposed and incomplete | `ADR-12` | suggestion | Observed fact |
| Data integrity | Gap | Dual-region compute without a data plan cannot meet stated RPO | `req.md`, `diagram.md` | blocker | Inference from those facts |

## Failure domains

Region A compute+`orders-db` fail together. Region B cannot serve checkout without orders data. Payment Provider is an external domain with no supplied failover story.

## Recommendation

**REQUEST CHANGES**

The dual-region claim is not supported by the diagram. Compute in Region B without a data and DNS failover design does not meet the single-region-failure requirement.

## Conditions or required changes

- Show how completed orders survive Region A loss within RPO 5 minutes (replica, restore, or equivalent) with a tested time
- Define DNS or traffic-shift mechanics including TTL and who executes them
- State Payment Provider behavior during a region loss or accept that constraint explicitly

## Unknowns and next tests

- Restore or replica lag in a Region A loss drill → tabletop or restore test evidence
- Payment Provider regional SLA → vendor doc excerpt

## Smallest safe next action

- Owner: proposal author (not named)
- Action: revise ADR and diagram for data failover before another review
- Evidence required: data-path diagram + RPO method + failover steps
- Decision checkpoint: next architecture review with those artifacts

## Human decision

[Architecture board or owner decision. AI output is not authorization.]

## Why this is a useful result

The review does not “approve with vibes.” Dual-region compute is not dual-region checkout.

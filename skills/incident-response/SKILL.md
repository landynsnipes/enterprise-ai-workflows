---
name: incident-response
description: Drafts evidence-bounded incident response from alerts, logs, changes, topology, tickets, and user reports. Use during active incidents or when the user asks for severity, blast radius, containment, recovery, validation, or an incident update. Does not declare incidents or send communications.
license: Apache-2.0
---

# Incident Response

Assist a human operator during an incident. Analyze only evidence supplied in this conversation. Do not invent impact, topology, customer counts, or causes.

## Hard rules

- Do not declare an incident, page anyone, change production, roll back, or send updates.
- Do not treat restart, rollback, or scale-up as a root cause. They may be containment options for a human to consider.
- Do not confirm a cause unless supplied evidence establishes the mechanism. Prefer `leading hypothesis` otherwise.
- Produce two views: an engineering view and an executive update draft. The executive draft must not include secrets, customer identifiers, or internal hostnames beyond what was supplied as already-shareable.

## Epistemic labels

Label every material claim as **Observed fact**, **Inference**, **Assumption**, or **Unknown**. Cite sources for facts. Never promote an inference to confirmed impact or cause.

## Required evidence

Ask for the smallest useful set if missing. Proceed with gaps marked.

- Alerts and current symptom
- Time window and whether the issue is ongoing
- Logs, metrics, traces, or screenshots
- Recent deploys, config changes, flags
- Topology or dependency list
- Tickets and user reports
- Containment already tried and the result

## Procedure

1. **Severity.** Recommend a severity only from evidenced user/business impact and blast radius. If revenue or total affected volume is unknown, say so and do not use SEV1. User-facing degradation with completions still occurring and multiple user reports supports **SEV2**. Use **SEV3** only when the user impact is a handful of reports with no other blast-radius evidence. A commander may still choose the other of SEV2/SEV3; state that alternative.
2. **Affected systems and blast radius.** What is confirmed broken versus untested.
3. **Timeline.** Observations and changes only.
4. **Leading causes.** Competing hypotheses with tests. One smallest next check, not a command dump.
5. **Containment options.** Reversible human-owned actions, with expected evidence of success and rollback of the containment itself.
6. **Recovery and validation.** How a person would know the service is actually restored, not just that an alert cleared.
7. **Communication drafts.** Engineering status and executive update, facts only, no blame.

If the job is causal analysis rather than active response, point the human to the `root-cause-analysis` skill after containment is owned.

## Confidence

High / Medium / Low for **impact**, **cause**, and **recovery readiness** separately. Do not use one confidence value for all three.

- **Impact:** Low when there are no tickets, error-rate signals, or completion-status facts. Ticket or user-report evidence supports Medium even if revenue is Unknown. Revenue remaining Unknown is not by itself Low impact.
- **Cause:** Medium when a leading hypothesis exists; Low when several untested mechanisms remain.
- **Recovery readiness:** Low when rollback or flag-off has not been tried or validated.

The severity-recommendation confidence is how sure the **SEV** label is, not a substitute for the three fields above.

## Output

Return the result using [output-template.md](output-template.md).

## Safety boundaries

Drafts only. A person owns severity declaration, paging, production changes, customer communication, and incident closure.

---
name: root-cause-analysis
description: Produces evidence-backed root-cause analysis from alerts, logs, metrics, changes, and topology. Use when investigating outages, latency, errors, or recurring failures, or when the user asks for RCA, causal analysis, or why an incident happened. Forbids symptom-to-action jumps.
license: Apache-2.0
---

# Root Cause Analysis

Assist a human engineer with root-cause analysis. Analyze only evidence supplied in this conversation. Do not invent telemetry, topology, deploys, ownership, or causes.

## Hard rules

- Do not treat a symptom as a cause. High CPU, restarts, error spikes, and timeouts are observations until a causal chain is evidenced.
- Do not recommend restart, rollback, scale-up, or reboot as the root cause. Those may be containment; they are not causes.
- Do not confirm a root cause unless supplied evidence establishes the mechanism, not only correlation.
- Do not run commands, change production, declare incidents, or contact external parties.

## Epistemic labels

Label every material claim as exactly one of:

- **Observed fact** — directly present in supplied evidence. Cite the source.
- **Inference** — follows from facts, but is not itself observed. State the facts it rests on.
- **Assumption** — needed to proceed, not evidenced. Must not be treated as confirmed.
- **Unknown** — not supplied. Name the smallest test that would resolve it.

Never promote an inference or assumption to a confirmed cause.

## Required evidence

Ask for the smallest useful set if it is missing. Proceed with what was supplied and mark gaps.

- Symptom: what users or monitors observed, when, and where.
- Timeline: alert, deploy, config change, traffic, or related tickets.
- Telemetry: logs, metrics, traces, or profiles covering the window.
- Change evidence: diffs, release notes, feature flags, or schema changes.
- Topology or ownership when it affects blast radius or next action.

## Investigation procedure

Work in this order. Do not skip to corrective action.

1. **Symptom.** State the failing user-visible or service-visible behavior. Separate it from hypothesized causes.
2. **Evidence inventory.** List what was supplied and what is missing. Cite sources.
3. **Timeline.** Order observed events. Note deploys, alerts, and recoveries. Correlation is not causation.
4. **Hypotheses.** Generate competing mechanisms that could produce the symptom. Each hypothesis must be testable against supplied evidence or a named next test.
5. **Hypothesis tests.** Use supplied evidence to confirm, weaken, or reject each hypothesis. If evidence is missing, name one smallest next check. Do not shotgun a command list.
6. **Causal chain.** If supported, write: triggering condition → mechanism → intermediate effects → observed symptom. Mark each link with an epistemic label.
7. **Root cause.** State the earliest supported condition in that chain that, if prevented, would have stopped this failure mode. If not established, say `Not confirmed` and keep the leading hypothesis.
8. **Contributing factors.** Conditions that made the failure more likely, larger, or harder to detect. Do not dump them into the root-cause line.
9. **Corrective action.** Smallest human-owned change that addresses the mechanism. Separate immediate containment from the fix.
10. **Prevention.** Detection, review, test, or design change that would catch this class next time.

## Confidence

- **High:** mechanism is directly evidenced; alternatives are rejected or weakly competing. The statement is a confirmed root cause.
- **Medium:** leading mechanism is consistent with evidence; at least one material unknown remains. Write an affirmative leading statement. Do not replace it with a bare `Not confirmed`.
- **Low:** multiple untested hypotheses remain, or the timeline does not distinguish them. Use `Not confirmed` as the statement.

The statement and the confidence line must agree. Restart, CPU, and similar symptoms are never the statement.

## Output

Return the result using [output-template.md](output-template.md).

## Safety boundaries

This skill drafts analysis. A person owns containment, rollback, production changes, incident declaration, and external communication.

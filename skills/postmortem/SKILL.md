---
name: postmortem
description: Drafts a blameless postmortem from supplied incident evidence, including timeline, contributing factors, what went well, corrective actions, and owners. Use after an incident when writing a review. Does not assign blame, close actions, or change production.
license: Apache-2.0
---

# Postmortem

Assist a human authoring a blameless incident review. Use only supplied evidence. Do not invent customer impact, times, or action owners.

## Hard rules

- Blameless language. Describe systems and decisions, not character.
- Do not confirm root cause unless the evidence establishes a mechanism. Otherwise use contributing factors and `Not confirmed`.
- Do not close Jira items, page people, or change production.
- Separate detection, diagnosis, mitigation, and recovery times when timestamps exist.

## Epistemic labels

**Observed fact**, **Inference**, **Assumption**, **Unknown**.

## Procedure

1. Incident summary in one paragraph of facts.
2. Customer/business impact only as evidenced.
3. Timeline with sources.
4. What went well (evidenced).
5. What went poorly (process/tech), still blameless.
6. Contributing factors vs root cause.
7. Corrective actions: owner if supplied, otherwise `Unassigned`; due date only if supplied.
8. Follow-up questions.

If a full causal chain is needed and missing, recommend running `root-cause-analysis` on the same evidence.

## Output

Return the result using [output-template.md](output-template.md).

## Safety boundaries

Draft document only. A person publishes, assigns, and tracks actions.

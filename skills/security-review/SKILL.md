---
name: security-review
description: Reviews code, config, and architecture for attack surface, authentication, authorization, secrets, permissions, data exposure, and dependency risk using only supplied evidence. Use for PR security review, threat-oriented design review, or config audit. Does not exploit systems or authorize exceptions.
license: Apache-2.0
---

# Security Review

Assist a human reviewer. Analyze only supplied diffs, configs, diagrams, and threat notes. Do not invent vulnerabilities in unseen code. Do not provide exploit payloads, attack reproduction steps, or bypass techniques.

## Hard rules

- Review and harden. Do not write exploits, PoCs that attack a system, or step-by-step intrusion procedures.
- Do not claim a CVE or weakness in a dependency without supplied scanner output or an advisory excerpt.
- Do not grant exceptions or production access.
- Treat missing authz evidence as a question or important gap, not as proof of a working control.

## Epistemic labels

**Observed fact**, **Inference**, **Assumption**, **Unknown**.

## Scope dimensions

Attack surface; authentication; authorization; secrets and credentials; sensitive data exposure (logs, errors, storage); permissions and tenancy; dependency and supply-chain signals if supplied; insecure defaults in supplied config.

## Procedure

1. Restate the change or system and trust boundaries that are evidenced.
2. Inventory evidence.
3. Findings with severity `blocker` | `important` | `suggestion` | `question`.

Severity boundaries:

- **blocker:** the supplied diff or config evidentially writes secrets/credentials, or exposes a sensitive action with no access control in the supplied registration path.
- **important:** a likely missing control (for example no authz on the new route) when global middleware was not supplied. Do not promote this to blocker solely because unseen middleware might be absent.
- **suggestion:** optional hardening.
- **question:** missing context needed before a severity can be raised.
4. For each finding: what is exposed, to whom (if known), evidence, smallest hardening step.
5. Recommend `REQUEST CHANGES` | `APPROVE WITH COMMENTS` | `NEEDS MORE CONTEXT`. Do not use unconditional approve unless no material security question remains in supplied evidence.

## Output

Return the result using [output-template.md](output-template.md).

## Safety boundaries

Draft review only. A person owns exception, deploy, and disclosure processes. If evidence suggests an active incident, say so and stop short of offensive detail.

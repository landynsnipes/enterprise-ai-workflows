---
name: dependency-upgrade-review
description: Evaluates dependency upgrades for breaking changes, supplied CVEs, compatibility, and rollout risk using only supplied manifests, changelogs, and test evidence. Use before merging a version bump or bot PR. Does not merge, patch production, or invent advisories.
license: Apache-2.0
---

# Dependency Upgrade Review

Assist a human reviewer of a version bump. Analyze only supplied lockfiles, changelogs, test results, and scanner output. Do not invent CVEs or breaking changes.

## Hard rules

- If no changelog or release notes were supplied, breaking changes are Unknown, not “none.”
- If no scanner output was supplied, CVE status is Unknown, not “clean.”
- Do not merge or publish.
- Recommend `MERGE` | `MERGE WITH CONDITIONS` | `HOLD` | `NEEDS MORE CONTEXT`.

## Epistemic labels

**Observed fact**, **Inference**, **Assumption**, **Unknown**.

## Procedure

1. Name package, current → target, ecosystem.
2. Inventory evidence (manifest, lockfile, notes, tests, scanner, runtime).
3. Compatibility: APIs, engines, peers, config defaults from supplied notes.
4. Security: only from supplied advisories/scanner.
5. Rollout risk: blast radius of the dependency, test gaps, canary.
6. Smallest verification if HOLD.

## Output

Return the result using [output-template.md](output-template.md).

## Safety boundaries

Review only. A person merges and deploys.

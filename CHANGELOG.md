# Changelog

All notable changes to this project are documented in this file.

## Unreleased

### Added

- Skill pack standard and `skills/` layout using canonical `SKILL.md` instructions plus ChatGPT, Claude, and Cursor adapters.
- Ten evidence-bounded skills: incident response, root-cause analysis, log investigator, postmortem, infrastructure troubleshooter, runbook generator, production change plan, architecture review, security review, and dependency upgrade review. Each includes a sanitized worked example and platform adapters.
- `SKILL.md` adapters on the existing code-review, CI/CD triage, and release-readiness workflow packs.
- Validator coverage for skill frontmatter, skill adapters, skill-pack structure, example template headings, and hard-rule invariants.
- Cursor evidence-only dry-runs recorded in `VALIDATION.md` for six skills; Claude blinded runs recorded for the three workflow packs and all ten skills. ChatGPT root-cause analysis recorded as PASS; other ChatGPT skill runs remain pending.
- CI/CD category boundaries, alternative-category field, Human decision on all workflow templates, workflow example invariants, and prompt/SKILL alignment checks.

## [0.1.0] - 2026-07-28

### Added

- Evidence-first workflow packs for AI-assisted code review, CI/CD failure triage, and release readiness.
- Sanitized worked examples with supplied evidence and completed output for every pack.
- A dependency-free workflow-pack validation script and manual ChatGPT/Claude validation matrix.
- Contribution guidance and the workflow-pack quality standard.
- Apache-2.0 licensing.

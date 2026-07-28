# Enterprise AI Workflows

Practical, reusable workflow packs for using AI with real enterprise engineering and operations work.

This project focuses on workflows that help teams use ChatGPT and Claude to understand context, investigate failures, prepare decisions, and draft high-quality work—while people retain control of consequential actions.

## Initial workflow packs

### Code Review

Turn a merge request or pull request into a structured review:

- Summarize the intended change
- Identify architectural, reliability, and maintainability risks
- Check test coverage and deployment implications
- Draft specific, actionable review feedback
- Separate confirmed findings from questions and assumptions

### CI/CD Failure Triage

Turn a failed pipeline into a focused investigation:

- Interpret the failing job and relevant logs
- Identify the likely failure category and owner
- Distinguish a code defect from environment, dependency, or configuration failure
- Propose the smallest safe next action
- Draft an issue, incident update, or handoff summary

### Release Readiness

Create a concise release decision brief from delivery evidence:

- Change summary
- Test and pipeline status
- Known risks and dependencies
- Deployment and rollback considerations
- Clear recommendation: proceed, proceed with conditions, or hold

## Design principles

- Built around real jobs, not generic prompting
- Platform-aware: useful in ChatGPT and Claude
- Evidence first: cite the source data used in conclusions
- Human-approved actions for consequential changes
- Easy to adapt to an organization's existing tools and terminology

## Roadmap

```text
workflows/
  code-review/
  ci-cd-failure-triage/
  release-readiness/

templates/
  evidence-summary/
  engineering-handoff/
  release-decision-brief/

examples/
  sample-merge-request-review/
  sample-pipeline-triage/
```

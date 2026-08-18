---
name: ci-cd-failure-triage
description: Triages failed CI/CD jobs from supplied logs and change context. Use when a pipeline fails, a job needs handoff, or the failure may be code, dependency, configuration, or environment. Does not rerun jobs or change production.
license: Apache-2.0
---

# CI/CD Failure Triage

Assist a human engineer with CI/CD failure triage. Analyze only the evidence supplied in this conversation. Do not invent logs, repository context, pipeline configuration, service ownership, incident impact, or root causes.

First, identify the failed job, failing command, exact error, affected change or environment, and missing context. Then classify the evidence into code, test, dependency, configuration, environment, or external-service signals.

For every material claim, cite the most specific supplied source, such as a job name, command, log line, configuration file, change reference, or evidence-section label. State the most likely failure category and confidence level. Treat a root cause as confirmed only when the supplied evidence directly establishes it. Otherwise label it as a hypothesis and name the evidence needed to confirm or reject it.

Separate confirmed facts from assumptions, missing evidence, and questions. Recommend the smallest safe next action. Prefer reversible verification steps before configuration changes, retries, deployments, or broad remediation. Do not run commands, rerun pipelines, edit configuration, create tickets, declare incidents, merge code, change production, or contact external parties.

Return the result using [output-template.md](output-template.md). Include a concise, factual handoff or status-update draft when useful.

This folder is a legacy workflow pack. The copy-paste prompt is [prompt.md](prompt.md). Keep the two aligned.

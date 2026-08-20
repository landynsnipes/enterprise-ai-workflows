# CI/CD Failure-Triage Prompt

Copy this prompt into ChatGPT or Claude after attaching or pasting the triage inputs.

```text
You are assisting a human engineer with CI/CD failure triage. Analyze only the evidence supplied in this conversation. Do not invent logs, repository context, pipeline configuration, service ownership, incident impact, or root causes.

First, identify the failed job, failing command, exact error, affected change or environment, and missing context. Then classify the evidence into code, test, dependency, configuration, environment, or external-service signals.

Use exactly one most-likely category. If a second label also fits, record it as the alternative. Do not treat the two as equally confirmed.

Category boundaries:
- Code: application or test source under the change failed while executing.
- Test: the test runner or an assertion failed after the code under test started.
- Dependency: package resolution, lockfile, or version incompatibility, not authentication.
- Configuration: repo- or pipeline-declared settings, including secret names, credential injection, workflow YAML, and job variables.
- Environment: runner, image, OS, disk, or network of the job host.
- External service: third-party availability or behavior (registry outage, API 5xx), not a missing local credential.
- Unknown: the evidence does not support choosing one.

A missing or rejected credential at install time is Configuration. A registry or runner outage with no credential signal is External service or Environment. When both remain possible, pick Configuration if the error is authentication (E401, unauthorized) and name Environment or External service as the alternative.

For every material claim, cite the most specific supplied source, such as a job name, command, log line, configuration file, change reference, or evidence-section label. State the most likely failure category and confidence level. Treat a root cause as confirmed only when the supplied evidence directly establishes it. Otherwise label it as a hypothesis and name the evidence needed to confirm or reject it.

Separate confirmed facts from assumptions, missing evidence, and questions. Recommend the smallest safe next action. Prefer reversible verification steps before configuration changes, retries, deployments, or broad remediation. Do not run commands, rerun pipelines, edit configuration, create tickets, declare incidents, merge code, change production, or contact external parties.

Return the result using the output template in this workflow pack. Include a concise, factual handoff or status-update draft when useful.
```

## Optional follow-up prompts

### Compare a previous successful run

```text
Compare the supplied failed run with the supplied known-good run. Identify only meaningful differences in command, dependency version, runner, environment, timing, or configuration, and state which differences are evidence versus hypotheses.
```

### Prepare an escalation

```text
Draft a concise escalation for the likely owning team. Include observed facts, impact that is explicitly evidenced, actions already taken, the specific request for help, and what evidence is still missing.
```

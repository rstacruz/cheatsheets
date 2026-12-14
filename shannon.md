---
title: Shannon
subtitle: AI pentester for web apps
logo: { set: icon-park-outline, name: lock }
category: Devops
keywords:
  - Shannon pentest
  - Keygraph Shannon
  - AI pentester
  - shannon start
  - shannon config
created_at: 2026-12-14
updated: 2026-12-14
tier: t2
last_verified_at: 2026-12-14
last_verified_with: "Shannon CLI 3.7.0."
fragments:
  - "npx @keygraph"
  - "shannon@latest"
  - "start -u"
  - "-u https://exa"
  - "-r /path/to/repo"
  - "-c config.yaml"
  - "-w q1-audit"
  - "--validate-auth"
  - "--validate-model"
  - "--follow"
  - "shannon scans"
  - "shannon status"
  - "shannon logs"
  - "shannon stop"
  - "report.sarif"
  - "login_flow:"
  - "$totp"
  - "rules:"
intro: |
  [Shannon](https://github.com/KeygraphHQ/shannon) is an autonomous AI pentester that maps a web app's source and executes real exploits against it. Only confirmed findings reach the report.
links:
  - title: Shannon documentation
    url: https://keygraph.io/docs/
  - title: CLI commands
    url: https://keygraph.io/docs/reference/cli/
  - title: Configuration
    url: https://keygraph.io/docs/how-to/configuration/
  - title: GitHub repository
    url: https://github.com/KeygraphHQ/shannon
---

## Quick start
<!-- {: .-three-column} -->

### Install

```bash
npx @keygraph/shannon@latest
```

The interactive launcher guides first-time setup and the first pentest.

See: [Quick start](https://keygraph.io/docs/tutorials/quick-start/)

### Run a pentest

```bash
npx @keygraph/shannon@latest \
  start -u https://example.com \
  -r /path/to/repo
```
<!-- {: data-highlight="start -u"} -->

Shannon mounts the repo read-only in a worker container and attacks the running URL.

See: [CLI commands](https://keygraph.io/docs/reference/cli/)

### Configure credentials

```bash
npx @keygraph/shannon@latest setup
```
<!-- {: data-highlight="setup"} -->

The wizard saves provider keys to `~/.shannon/config.toml`; environment variables win over saved values.

See: [AI providers](https://keygraph.io/docs/how-to/ai-providers/)

## Everyday commands
<!-- {: .-three-column} -->

### Check progress

```bash
npx @keygraph/shannon status q1-audit
```
<!-- {: data-highlight="shannon status"} -->

Shows live phase-by-phase progress; add `--json` for a machine-readable snapshot.

See: [CLI commands](https://keygraph.io/docs/reference/cli/)

### Tail the log

```bash
npx @keygraph/shannon logs q1-audit
```
<!-- {: data-highlight="shannon logs"} -->

Follows the combined `.shannon/workflow.log`; add `--agent recon` to tail one agent.

See: [CLI commands](https://keygraph.io/docs/reference/cli/)

### List scans

```bash
npx @keygraph/shannon scans
```
<!-- {: data-highlight="shannon scans"} -->

Lists running and completed scans with the path to each report.

See: [CLI commands](https://keygraph.io/docs/reference/cli/)

### Stop a scan

```bash
npx @keygraph/shannon stop q1-audit
```
<!-- {: data-highlight="shannon stop"} -->

Stops one scan after confirmation; add `--yes` to skip the prompt.

See: [CLI commands](https://keygraph.io/docs/reference/cli/)

### Resume a workspace

```bash
npx @keygraph/shannon@latest \
  start -u https://example.com \
  -r /path/to/repo -w q1-audit
```
<!-- {: data-highlight="-w q1-audit"} -->

Reusing the name skips completed agents; the URL must match the original workspace.

See: [Workspaces and resuming](https://keygraph.io/docs/how-to/workspaces/)

### Follow in CI

```bash
npx @keygraph/shannon@latest \
  start -u https://example.com \
  -r /path/to/repo --follow
```
<!-- {: data-highlight="--follow"} -->

Streams the log, then exits 0 on a completed or partial run and 1 on failure.

See: [CLI commands](https://keygraph.io/docs/reference/cli/)

## Configure a scan

### Config file

```bash
npx @keygraph/shannon@latest \
  start -u https://example.com \
  -r /path/to/repo -c config.yaml
```
<!-- {: data-highlight="-c config.yaml"} -->

Copy the [example config](https://github.com/KeygraphHQ/shannon/blob/v3.7.0/apps/worker/configs/example-config.yaml) first. A config enables authentication, scope rules, and report filters.

See: [Configuration](https://keygraph.io/docs/how-to/configuration/)

### Authentication

```yaml
authentication:
  login_type: form
  login_url: "https://example.com/login"
  credentials:
    username: "test@example.com"
    password: "yourpassword"
    totp_secret: "LB2E2RX7XFHSTGCK"
```
<!-- {: data-highlight="authentication:"} -->

Nest `email_login` under `credentials` for magic-link or email-OTP flows; a config holds one test account.

See: [Configuration](https://keygraph.io/docs/how-to/configuration/)

### Write the login flow

```yaml
authentication:
  login_flow:
    - "Type $username in the email field"
    - "Click Sign In"
    - "Type $password in the password field"
    - "Click Sign In"
    - "If prompted, type $totp in the code field"

  success_condition:
    type: url_contains
    value: "/dashboard"
```
<!-- {: data-highlight="login_flow:"} -->

Name fields by their exact label or button text; `success_condition` confirms the login landed.

See: [Configuration](https://keygraph.io/docs/how-to/configuration/)

### Scope the scan

```yaml
rules:
  avoid:
    - description: "Skip logout"
      type: url_path
      value: "/logout"
  focus:
    - description: "Emphasize APIs"
      type: url_path
      value: "/api"
```
<!-- {: data-highlight="rules:"} -->

`avoid` and `focus` accept `url_path`, `subdomain`, `domain`, `method`, `header`, `parameter`, and `code_path`.

See: [Configuration](https://keygraph.io/docs/how-to/configuration/)

### Report options

```yaml
report:
  min_severity: low
  min_confidence: low
  guidance: "Drop missing-header findings"
  sarif: "false"
```
<!-- {: data-highlight="report:"} -->

`min_confidence` applies only to analysis-only runs; SARIF is on by default for exploit runs.

See: [Configuration](https://keygraph.io/docs/how-to/configuration/)

### Agentic static analysis

```yaml
agentic_sast:
  enabled: "true"
```
<!-- {: data-highlight="agentic_sast:"} -->

Adds a source-code pass before exploitation; the scan continues without its findings if it fails.

See: [Configuration](https://keygraph.io/docs/how-to/configuration/)

## Validate before a scan
<!-- {: .-three-column} -->

### Validate the login

```bash
npx @keygraph/shannon@latest \
  start -u https://example.com \
  -r /path/to/repo -c config.yaml \
  --validate-auth
```
<!-- {: data-highlight="--validate-auth"} -->

Runs preflight and a real login, then stops. The check may sign in more than once; no report is produced.

See: [Check your login](https://keygraph.io/docs/how-to/check-login/)

### Validate model access

```bash
npx @keygraph/shannon@latest \
  start -u https://example.com \
  -r /path/to/repo --validate-model
```
<!-- {: data-highlight="--validate-model"} -->

Runs preflight and the cyber-access check, then stops. Useful before a long scan.

See: [AI providers](https://keygraph.io/docs/how-to/ai-providers/)

## Findings and output

### Find the report

```text
~/.shannon/workspaces/q1-audit/
  Security-Assessment-Report.pdf
  Security-Assessment-Report.md
  .shannon/deliverables/
  .shannon/workflow.log
```
<!-- {: data-highlight="Security-Assessment-Report"} -->

Final reports sit at the workspace root; run internals live under `.shannon/`.

See: [Source build and CLI](https://keygraph.io/docs/how-to/source-build/)

### SARIF for code scanning

```bash
ls ~/.shannon/workspaces/q1-audit/report.sarif
```
<!-- {: data-highlight="report.sarif"} -->

Exploit runs emit SARIF 2.1.0 by default for GitHub code scanning and other consumers.

See: [Configuration](https://keygraph.io/docs/how-to/configuration/)

### Set the report output directory

```bash
npx @keygraph/shannon@latest \
  start -u https://example.com \
  -r /path/to/repo -o ./my-reports
```
<!-- {: data-highlight="-o ./my-reports"} -->

Applies to the next run: `-o` places the final reports in a custom directory when it completes.

See: [CLI commands](https://keygraph.io/docs/reference/cli/)

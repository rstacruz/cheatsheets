---
title: How to run a Shannon pentest against a target
link_title: Run a Shannon pentest
subtitle: Pentest a running web app
description: 'Run `npx @keygraph/shannon@latest start -u URL -r /path/to/repo` to attack a running app with its source; only confirmed exploits reach the report.'
layout: snippet
category: Security
parent: /shannon
last_verified_with: "Shannon CLI 3.7.0."
created_at: 2026-12-14
updated: 2026-12-14
last_verified_at: 2026-12-14
links:
  - title: CLI commands
    url: https://keygraph.io/docs/reference/cli/
  - title: Quick start
    url: https://keygraph.io/docs/tutorials/quick-start/
---

## Running a pentest
<!-- {: .-snippets} -->

### Run the pentest
<!-- {: .-snippet} -->

```bash
npx @keygraph/shannon@latest \
  start -u https://example.com \
  -r /path/to/repo
```
<!-- {: data-highlight="start -u"} -->

**Launches a full scan.** Shannon mounts the repo read-only in a worker container and attacks the running target. See [CLI commands](https://keygraph.io/docs/reference/cli/).

### Scan with a config
<!-- {: .-snippet} -->

```bash
npx @keygraph/shannon@latest \
  start -u https://example.com \
  -r /path/to/repo -c config.yaml
```
<!-- {: data-highlight="-c config.yaml"} -->

**Adds auth and scope rules.** A config enables authenticated testing, focus areas, and report filters. See [Configuration](https://keygraph.io/docs/how-to/configuration/).

### Scope the scan
<!-- {: .-snippet} -->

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

**Keeps testing in scope.** `focus` narrows testing; `avoid` excludes paths or code paths. See [Configuration](https://keygraph.io/docs/how-to/configuration/).

### Stream progress in CI
<!-- {: .-snippet} -->

```bash
npx @keygraph/shannon@latest \
  start -u https://example.com \
  -r /path/to/repo --follow
```
<!-- {: data-highlight="--follow"} -->

**Waits for the result.** `--follow` streams the log and exits 0 on a completed or partial run, 1 on failure. See [CLI commands](https://keygraph.io/docs/reference/cli/).

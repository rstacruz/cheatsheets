---
title: How to resume an interrupted Shannon scan
link_title: Resume a Shannon scan
subtitle: Resume with its workspace name
description: 'Run `npx @keygraph/shannon@latest start -u URL -r /path/to/repo -w q1-audit` to resume a workspace and skip finished agents.'
layout: snippet
category: Security
parent: /shannon
last_verified_with: "Shannon CLI 3.7.0."
created_at: 2026-12-17
updated: 2026-12-17
last_verified_at: 2026-12-17
links:
  - title: Workspaces and resuming
    url: https://keygraph.io/docs/how-to/workspaces/
  - title: CLI commands
    url: https://keygraph.io/docs/reference/cli/
---

## Resuming a scan
<!-- {: .-snippets} -->

### Resume by workspace name
<!-- {: .-snippet} -->

```bash
npx @keygraph/shannon@latest \
  start -u https://example.com \
  -r /path/to/repo -w q1-audit
```
<!-- {: data-highlight="-w q1-audit"} -->

**Skips completed agents.** Reuse the same name and URL; a mismatched URL is rejected. See [Workspaces and resuming](https://keygraph.io/docs/how-to/workspaces/).

### Find the workspace name
<!-- {: .-snippet} -->

```bash
ls ~/.shannon/workspaces
```
<!-- {: data-highlight="~/.shannon/workspaces"} -->

**Lists saved workspaces.** `scans` omits interrupted runs with no report; list the directory (`./workspaces` in source builds) and copy a name into `-w`. See [Workspaces](https://keygraph.io/docs/how-to/workspaces/).

### Stop a running scan
<!-- {: .-snippet} -->

```bash
npx @keygraph/shannon stop q1-audit
```
<!-- {: data-highlight="shannon stop"} -->

**Stops one scan.** Confirmation is required; add `--yes` to skip it. The workspace stays for a later resume. See [CLI commands](https://keygraph.io/docs/reference/cli/).

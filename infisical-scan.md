---
title: How to scan a repo for leaked secrets
link_title: Infisical secret scan
subtitle: Scan git history locally
logo: { src: /assets/logos/infisical.svg }
category: Devops
layout: snippet
parent: /infisical
description: 'Run `infisical scan --verbose` to scan git history for leaked secrets locally; the staged mode scans staged changes before a commit.'
last_verified_with: "Infisical CLI 0.45.21."
created_at: 2026-12-13
updated: 2026-12-13
links:
  - title: scan
    url: https://infisical.com/docs/cli/reference#scan
  - title: Infisical cheatsheet
    url: ./infisical
---

## Scan for leaks
<!-- {: .-snippets} -->

### Scan git history
<!-- {: .-snippet} -->

```bash
infisical scan --verbose
```
<!-- {: data-highlight="infisical scan"} -->

**Scans every branch locally.** By default the CLI reads `git log -p` for all commits on all branches, with no Infisical login needed. The `git-changes` and `install` cards below cover the working tree and the pre-commit hook. See [scan](https://infisical.com/docs/cli/reference#scan).

### Scan staged changes
<!-- {: .-snippet} -->

```bash
infisical scan git-changes --staged --verbose
```
<!-- {: data-highlight="--staged"} -->

**Checks what you'd commit.** `git-changes` reads `git diff` — staged with `--staged`, unstaged without it — so it fits a pre-commit check. See [scan git-changes](https://infisical.com/docs/cli/reference#scan-git-changes).

### Block commits with a hook
<!-- {: .-snippet} -->

```bash
infisical scan install --pre-commit-hook
```
<!-- {: data-highlight="--pre-commit-hook"} -->

**Installs a blocking hook.** The hook runs the staged scan before each commit and blocks on findings; opt out per repo with `git config hooks.infisical-scan false`. See [scan install](https://infisical.com/docs/cli/reference#scan-install).

### Write a report
<!-- {: .-snippet} -->

```bash
infisical scan --report-path=findings.json \
  --report-format=json \
  --baseline-path=baseline.json
```
<!-- {: data-highlight="--report-path"} -->

**Writes machine-readable findings.** `--report-format` takes `json`, `csv`, `sarif`, or `junit` for CI, and `--baseline-path` suppresses findings from an earlier run. See [scan](https://infisical.com/docs/cli/reference#scan).

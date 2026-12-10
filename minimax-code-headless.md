---
title: How to run MiniMax Code headlessly
link_title: MiniMax Code headless runs
subtitle: Run mcode from scripts
logo: { src: /assets/logos/minimax.svg }
category: Agents
layout: snippet
parent: /minimax-code
description: 'Run `mcode exec "prompt"` to finish one task without the TUI; add `--output-format json` for scripts.'
created_at: 2026-12-11
updated: 2026-12-11
last_verified_at: 2026-12-11
last_verified_with: "MiniMax Code CLI 0.8.8."
links:
  - title: Headless and CI
    url: https://agent.minimax.io/docs/cli/automation
  - title: MiniMax Code cheatsheet
    url: /minimax-code
---

## Headless runs
<!-- {: .-snippets} -->

### One task
<!-- {: .-snippet} -->

```bash
mcode exec "Run the tests and fix the failures"
```
<!-- {: data-highlight="mcode exec"} -->

**Runs one task headlessly.** Sign in or configure a provider first. See [headless mode](https://agent.minimax.io/docs/cli/automation).

### JSON output
<!-- {: .-snippet} -->

```bash
mcode exec \
  --cwd ./repo \
  --output-format json \
  "Analyze the failure and fix it"
```
<!-- {: data-highlight="--output-format json"} -->

**Emits one result document.** stdout carries the result; diagnostics go to stderr. See [output formats](https://agent.minimax.io/docs/cli/automation#output-formats).

### Read stdin
<!-- {: .-snippet} -->

```bash
cat task.txt | mcode exec --input -
```
<!-- {: data-highlight="--input -"} -->

**Reads a prompt from stdin.** `--input -` is explicit; don't combine it with a positional prompt. See [input](https://agent.minimax.io/docs/cli/automation#input).

### Attach files
<!-- {: .-snippet} -->

```bash
mcode exec \
  --file logs/build.log \
  --file screenshots/failure.png \
  "Find the build failure"
```
<!-- {: data-highlight="--file"} -->

**Adds logs and images.** Up to 20 files and 100 MiB total (0.7.7+). See [attachments](https://agent.minimax.io/docs/cli/automation#attachments), [changelog](https://agent.minimax.io/docs/changelog).

### Bound a run
<!-- {: .-snippet} -->

```bash
mcode exec \
  --timeout 2m \
  --max-steps 20 \
  "Run the smallest verification"
```
<!-- {: data-highlight="--timeout 2m; --max-steps 20"} -->

**Limits time and steps.** Check the exit code and the JSON `status`. See [timeouts and exit codes](https://agent.minimax.io/docs/cli/automation#timeouts-limits-and-cancellation).

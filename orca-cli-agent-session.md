---
title: How to read and send input in an Orca terminal
link_title: Read and send Orca input
subtitle: Read, send, and wait
description: Read `orca terminal read` before sending input with `orca terminal send --text`, then wait with `orca terminal wait --for tui-idle`.
logo: { set: icon-park-outline, name: code-brackets }
category: Agent IDEs
layout: snippet
parent: /orca-cli
last_verified_with: "Orca 1.4.282."
created_at: 2026-11-29
updated: 2026-11-29
last_verified_at: 2026-11-29
tier: t3
links:
  - title: Orca CLI reference
    url: https://orca.dev/docs/cli/reference#terminals
  - title: Agents and sessions
    url: https://orca.dev/docs/model/agents-sessions
---

## Terminal control
<!-- {: .-snippets} -->

### Read first
<!-- {: .-snippet} -->

```bash
# active worktree terminals
orca terminal list --worktree active --json
```

```bash
# accumulated stream
orca terminal read --terminal <handle> --json
```

```bash
# rendered frame
orca terminal read --terminal <handle> \
  --screen --json
```
<!-- {: data-highlight="--screen"} -->

**Reads the current output.** `--screen` returns the rendered frame instead of the stripped stream. See [terminals](https://orca.dev/docs/cli/reference#terminals).

### Send a prompt
<!-- {: .-snippet} -->

```bash
orca terminal send --terminal <handle> \
  --text "run the focused tests" \
  --enter --json
```
<!-- {: data-highlight="--enter"} -->

**Sends text and Enter.** A receipt proves input was accepted, not that a turn started. See [terminals](https://orca.dev/docs/cli/reference#terminals).

### Prove submission
<!-- {: .-snippet} -->

```bash
orca terminal send --terminal <handle> \
  --text "yes, continue" --enter \
  --wait-submit 30 --json
```
<!-- {: data-highlight="--wait-submit 30"} -->

**Waits for turn proof.** `--wait-submit` observes the same prompt without resending it. See [terminal rules](https://raw.githubusercontent.com/stablyai/orca/main/skill-guides/orca-cli.md).

### Wait for idle
<!-- {: .-snippet} -->

```bash
orca terminal wait --terminal <handle> \
  --for tui-idle --timeout-ms 300000 \
  --json
```
<!-- {: data-highlight="tui-idle"} -->

**Waits for idle.** Always set a timeout; `--for exit` waits for the process instead. See [terminals](https://orca.dev/docs/cli/reference#terminals).

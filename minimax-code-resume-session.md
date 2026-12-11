---
title: How to resume a MiniMax Code session
link_title: Resume a MiniMax Code session
subtitle: Reopen previous work
logo: { src: /assets/logos/minimax.svg }
category: Agents
layout: snippet
parent: /minimax-code
description: 'Run `mcode --continue` to reopen the latest session in the current workspace, or `mcode --session <id>` to pick one.'
created_at: 2026-12-11
updated: 2026-12-11
last_verified_at: 2026-12-11
last_verified_with: "MiniMax Code CLI 0.8.8."
links:
  - title: Quick start
    url: https://agent.minimax.io/docs/cli/quick-start
  - title: MiniMax Code cheatsheet
    url: /minimax-code
---

## Resume sessions
<!-- {: .-snippets} -->

### Continue the latest
<!-- {: .-snippet} -->

```bash
mcode --continue
```
<!-- {: data-highlight="mcode --continue"} -->

**Reopens the latest session.** Run it from the project directory you want to work in. See [continue a session](https://agent.minimax.io/docs/cli/quick-start#continue-an-existing-session).

### Browse sessions
<!-- {: .-snippet} -->

```bash
mcode --session
```
<!-- {: data-highlight="mcode --session"} -->

**Opens the session manager.** `/sessions [query]` searches inside the TUI. See [slash commands](https://agent.minimax.io/docs/cli/features#slash-command-reference).

### Open a specific session
<!-- {: .-snippet} -->

```bash
mcode --session <session-id>
```
<!-- {: data-highlight="mcode --session <session-id>"} -->

**Resumes by ID.** `--resume <id>` aliases `--session <id>`; `--continue`, `--session`, and `--resume` cannot be combined. See [command reference](https://agent.minimax.io/docs/cli/reference).

### Resume in a script
<!-- {: .-snippet} -->

```bash
mcode exec --cwd ./repo \
  --continue "Finish the tests"
```
<!-- {: data-highlight="--continue"} -->

**Resumes in headless mode.** Pass the same `--prompt-mode` when a session used a non-default mode. See [sessions and recovery](https://agent.minimax.io/docs/cli/automation#sessions-and-recovery).

### Recover in the TUI
<!-- {: .-snippet} -->

```text
/sessions [query]
/rewind
/fork
```
<!-- {: data-highlight="/sessions; /rewind; /fork"} -->

**Manages session history.** Search, rewind a turn, or fork a branch before continuing. See [session management](https://agent.minimax.io/docs/cli/workflows#session-management).

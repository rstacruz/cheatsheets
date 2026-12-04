---
title: How to use GitHub Copilot CLI commands
link_title: Copilot CLI commands
subtitle: Navigate the interactive CLI
category: Agents
layout: snippet
parent: /github-copilot-cli
description: 'Run `copilot` for the interactive TUI, type `@file` to add context, and use `/permissions` to change approvals.'
last_verified_with: "GitHub Copilot CLI 1.0.120."
created_at: 2026-12-05
updated: 2026-12-05
last_verified_at: 2026-12-05
fragments:
  - "copilot"
  - "-i"
  - "@src/app.js"
  - "#123"
  - "!git status"
  - "Esc"
  - "Ctrl+C"
  - "Ctrl+L"
  - "Ctrl+R"
  - "/new"
  - "/resume"
  - "/permissions"
  - "/yolo"
links:
  - title: Copilot CLI cheatsheet
    url: /github-copilot-cli
  - title: CLI command reference
    url: https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference
  - title: Working with sessions
    url: https://docs.github.com/en/copilot/how-tos/copilot-cli/use-copilot-cli/work-with-multiple-sessions
---

## Interact
<!-- {: .-snippets} -->

### Start a session
<!-- {: .-snippet} -->

```bash
copilot
```
<!-- {: data-highlight="copilot"} -->

**Opens the interactive TUI.** Add `-i "explain this repo"` to start with a prompt. See [Copilot CLI overview](https://docs.github.com/en/copilot/how-tos/copilot-cli/use-copilot-cli/overview).

### Add file context
<!-- {: .-snippet} -->

```text
@src/app.js explain this file
#123 summarize the discussion
```
<!-- {: data-highlight="@src/app.js; #123"} -->

**Includes files and issues.** `@` adds a file; `#` adds a GitHub issue or PR. See [global shortcuts](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference#global-shortcuts-in-the-interactive-interface).

### Run shell commands
<!-- {: .-snippet} -->

```bash
!git status
```
<!-- {: data-highlight="!git status"} -->

**Executes locally.** `!` bypasses Copilot; `!` alone opens shell mode, and `$` needs a local, trusted, idle TTY. See [global shortcuts](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference#global-shortcuts-in-the-interactive-interface).

### Keyboard shortcuts
<!-- {: .-snippet} -->

```text
Esc       cancel; twice to interrupt
Ctrl+C    cancel; twice to exit
Ctrl+L    clear the screen
Ctrl+Q    queue while busy
Ctrl+R    search command history
?         quick help on empty prompt
```
<!-- {: data-highlight="Ctrl+C"} -->

**Handles common keys.** `Ctrl+X`, `/` runs a slash command mid-prompt. See [keyboard shortcuts](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference#global-shortcuts-in-the-interactive-interface).

### Switch sessions
<!-- {: .-snippet} -->

```text
/new
/resume
/exit
```
<!-- {: data-highlight="/resume"} -->

**Changes sessions.** `copilot --continue` resumes the latest session for this branch or repository. See [work with sessions](https://docs.github.com/en/copilot/how-tos/copilot-cli/use-copilot-cli/work-with-multiple-sessions).

### Change approvals
<!-- {: .-snippet} -->

```text
/permissions assisted
/permissions allow-all
```
<!-- {: data-highlight="/permissions"} -->

**Switches permission modes.** `/allow-all` and `/yolo` are aliases for allow-all. See [assisted approval](https://docs.github.com/en/copilot/concepts/customizations/allowing-safe-commands).

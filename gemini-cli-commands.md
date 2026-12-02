---
title: How to use Gemini CLI commands
link_title: Gemini CLI commands
subtitle: Start, prompt, and resume sessions
logo: { src: /assets/logos/gemini.svg }
category: Agents
layout: snippet
parent: /gemini-cli
description: 'Run `gemini` for the TUI, `gemini -p "query"` for one answer, `gemini -i "query"` to keep chatting, and `gemini -r latest` to resume.'
last_verified_with: "Gemini CLI 0.72.0."
created_at: 2026-12-02
updated: 2026-12-02
last_verified_at: 2026-12-02
fragments:
  - "gemini"
  - "gemini -p"
  - "gemini -i"
  - "gemini -r"
  - "-r latest"
  - "\"explain\""
  - "fix the tests"
  - "/help"
  - "/model"
  - "/chat"
  - "/mcp"
  - "/memory"
  - "/quit"
  - "TUI"
  - "--list-sessions"
links:
  - title: Gemini CLI cheatsheet
    url: /gemini-cli
  - title: CLI reference
    url: https://geminicli.com/docs/cli/cli-reference/
  - title: CLI commands
    url: https://geminicli.com/docs/reference/commands/
---

## Run a session
<!-- {: .-snippets} -->

### Start the TUI
<!-- {: .-snippet} -->

```bash
gemini
```
<!-- {: data-highlight="gemini"} -->

**Opens the interactive TUI.** The first run asks you to choose an authentication method. See [CLI reference](https://geminicli.com/docs/cli/cli-reference/).

### Prompt on start
<!-- {: .-snippet} -->

```bash
gemini "explain this repo"
```
<!-- {: data-highlight="gemini \"explain"} -->

**Sends a prompt.** The TUI stays open after the first answer. See [CLI reference](https://geminicli.com/docs/cli/cli-reference/).

### Print one answer
<!-- {: .-snippet} -->

```bash
gemini -p "summarize README"
```
<!-- {: data-highlight="gemini -p"} -->

**Answers once and exits.** `-p` forces non-interactive mode, which is useful in scripts. See [CLI reference](https://geminicli.com/docs/cli/cli-reference/).

### Prompt, then chat
<!-- {: .-snippet} -->

```bash
gemini -i "explain this repo"
```
<!-- {: data-highlight="gemini -i"} -->

**Runs, then chats.** The prompt executes and the TUI stays open. `-i` is `--prompt-interactive`. See [CLI reference](https://geminicli.com/docs/cli/cli-reference/).

### Resume a session
<!-- {: .-snippet} -->

```bash
gemini -r latest "fix the tests"
```
<!-- {: data-highlight="gemini -r latest"} -->

**Continues a saved conversation.** Use a session ID or index instead of `latest`; `gemini --list-sessions` lists them. See [CLI reference](https://geminicli.com/docs/cli/cli-reference/).

### In-session commands
<!-- {: .-snippet} -->

```bash
/help
/model
/chat
/mcp
/memory
/quit
```
<!-- {: data-highlight="/help; /model; /chat; /mcp"} -->

**Controls the current session.** Use `/model` to switch models, `/chat` to browse history, and `/quit` to exit. See [CLI commands](https://geminicli.com/docs/reference/commands/).

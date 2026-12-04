---
title: How to run Antigravity from the terminal
link_title: Antigravity CLI commands
subtitle: Use the agy CLI
logo: { src: /assets/logos/antigravity.svg }
category: Agent IDEs
layout: snippet
parent: /antigravity
description: 'Run `agy` for the TUI, `agy -i "explain this repo"` to open with a prompt, or `agy -p` for one answer and exit.'
last_verified_with: "Antigravity CLI 1.5.24."
created_at: 2026-12-05
updated: 2026-12-05
last_verified_at: 2026-12-05
fragments:
  - "agy"
  - "agy -i"
  - "agy -p"
  - "agy -c"
  - "--prompt"
  - "--conversation"
  - "explain this"
  - "failing tests"
  - "summarize"
  - "jq -r"
  - "response"
  - "agy models"
links:
  - title: Antigravity cheatsheet
    url: /antigravity
  - title: CLI commands
    url: https://antigravity.google/docs/cli/reference/
---

## Terminal use
<!-- {: .-snippets} -->

### Start the TUI
<!-- {: .-snippet} -->

```bash
agy
```
<!-- {: data-highlight="agy"} -->

**Opens the agent here.** The workspace is scoped to the current directory. See [CLI commands](https://antigravity.google/docs/cli/reference/).

### Open with a prompt
<!-- {: .-snippet} -->

```bash
agy -i "explain this repo"
```
<!-- {: data-highlight="-i"} -->

**Opens TUI with a prompt.** `-i` is short for `--prompt-interactive`. See [CLI commands](https://antigravity.google/docs/cli/reference/).

### Run once
<!-- {: .-snippet} -->

```bash
agy -p "list the failing tests"
```
<!-- {: data-highlight="-p"} -->

**Prints one answer and exits.** `-p` is short for `--print`, also spelled `--prompt`. See [Headless mode](https://antigravity.google/docs/cli/headless/).

### Resume a conversation
<!-- {: .-snippet} -->

```bash
agy -c
```
<!-- {: data-highlight="-c"} -->

**Continues the last conversation.** Use `agy --conversation <id>` for a specific one. See [Resume](https://antigravity.google/docs/cli/commands/resume/).

### JSON for scripts
<!-- {: .-snippet} -->

```bash
agy -p "summarize README" \
  --output-format json | jq -r '.response'
```
<!-- {: data-highlight="--output-format json"} -->

**Returns one JSON envelope.** It carries `response`, `usage`, and `conversation_id`. See [Headless mode](https://antigravity.google/docs/cli/headless/).

### List models
<!-- {: .-snippet} -->

```bash
agy models
```
<!-- {: data-highlight="agy models"} -->

**Prints model IDs.** Pass one with `--model` or choose it with `/model`. See [Models](https://antigravity.google/docs/models/).

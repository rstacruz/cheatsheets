---
title: How to start Codex with a local Unsloth model
link_title: Start Codex with Unsloth
subtitle: Local model for Codex
category: Python
layout: snippet
parent: /unsloth
description: "Run `unsloth start codex --lean` to use a local Unsloth model in Codex with shorter instructions and fewer tools."
created_at: 2026-12-09
updated: 2026-12-09
last_verified_at: 2026-12-09
last_verified_with: "Unsloth 2026.12.5, Desktop 0.1.931-beta."
keywords: [Unsloth, OpenAI Codex, local LLM]
links:
  - title: Unsloth Start
    url: https://unsloth.ai/docs/integrations/unsloth-start
  - title: Unsloth cheatsheet
    url: /unsloth
---

## Start Codex
<!-- {: .-snippets} -->

### Connect a model
<!-- {: .-snippet} -->

```sh
unsloth start codex
```
<!-- {: data-highlight="unsloth start codex"} -->

**Connects for one session.** Unsloth starts a GGUF server when needed and leaves your Codex config untouched. See [Unsloth Start](https://unsloth.ai/docs/integrations/unsloth-start).

### Use lean mode
<!-- {: .-snippet} -->

```sh
unsloth start codex --lean
```
<!-- {: data-highlight="--lean"} -->

**Drops optional tools.** Codex uses shorter instructions and skips web search, image viewing, and delegation. It needs Codex 0.147.0 or newer. See [lean mode](https://github.com/unslothai/unsloth/pull/20842).

### Resume a session
<!-- {: .-snippet} -->

#### First launch

```sh
unsloth start codex --persist
```
<!-- {: data-highlight="--persist"} -->

#### Resume

```sh
unsloth start codex --persist \
  resume --last
```
<!-- {: data-highlight="--persist"} -->

**Keeps the managed home.** Use `--persist` on the first launch and again when resuming; the Codex home is temporary otherwise. See [sessions](https://unsloth.ai/docs/integrations/unsloth-start).

### Preview the command
<!-- {: .-snippet} -->

```sh
unsloth start codex --no-launch
```
<!-- {: data-highlight="--no-launch"} -->

**Prints the launch command.** The generated environment includes credentials, so keep the output private. See [command options](https://unsloth.ai/docs/integrations/unsloth-start).

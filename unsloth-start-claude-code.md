---
title: How to start Claude Code with a local Unsloth model
link_title: Start Claude Code with Unsloth
subtitle: Local model for Claude Code
category: Python
layout: snippet
parent: /unsloth
description: "Run `unsloth start claude` from your project folder to point Claude Code at a local Unsloth model for one session."
created_at: 2026-12-09
updated: 2026-12-09
last_verified_at: 2026-12-09
last_verified_with: "Unsloth 2026.12.5, Desktop 0.1.931-beta."
keywords: [Unsloth, Claude Code, local LLM]
links:
  - title: Unsloth Start
    url: https://unsloth.ai/docs/integrations/unsloth-start
  - title: Unsloth cheatsheet
    url: /unsloth
---

## Start Claude Code
<!-- {: .-snippets} -->

### Connect a model
<!-- {: .-snippet} -->

```sh
unsloth start claude
```
<!-- {: data-highlight="unsloth start claude"} -->

**Connects for one session.** Unsloth sets the endpoint, API key, and model for this launch without editing Claude's config. See [Unsloth Start](https://unsloth.ai/docs/integrations/unsloth-start).

### Use fewer tools
<!-- {: .-snippet} -->

```sh
unsloth start claude --lean
```
<!-- {: data-highlight="--lean"} -->

**Limits tools to four.** `--lean` keeps Bash, Read, Edit, and Write for models with smaller context windows. See [lean mode](https://github.com/unslothai/unsloth/pull/20842).

### Pick a quant
<!-- {: .-snippet} -->

```sh
unsloth start claude \
  --model unsloth/Qwen4-35B-A3B-GGUF:UD-IQ4_XS
```
<!-- {: data-highlight="--model"} -->

**Selects a GGUF quant.** The suffix after `:` picks the variant; Unsloth can start a temporary server when none is running. See [model options](https://unsloth.ai/docs/integrations/unsloth-start).

### Resume a session
<!-- {: .-snippet} -->

```sh
unsloth start claude --continue
```
<!-- {: data-highlight="--continue"} -->

**Reopens the last session.** Claude Code uses its normal session store, so `--persist` is not needed. See [sessions](https://unsloth.ai/docs/integrations/unsloth-start).

---
title: How to run an Ollama model from the terminal
link_title: Run Ollama model
subtitle: Chat, prompt, and pipe input
logo: { set: icon-park-outline, name: play }
category: Agents
layout: snippet
parent: /ollama
description: "Run `ollama run gemma4:e2b` to open an interactive chat, then type a message; use `/bye` to exit."
last_verified_with: "Ollama 0.40.21."
created_at: 2026-11-30
updated: 2026-11-30
last_verified_at: 2026-12-05
links:
  - title: CLI reference
    url: https://docs.ollama.com/cli.md
  - title: Quickstart
    url: https://docs.ollama.com/quickstart.md
  - title: Ollama cheatsheet
    url: ./ollama
---

## Prompting a model
<!-- {: .-snippets} -->

### Start a chat
<!-- {: .-snippet} -->

```bash
ollama run gemma4:e2b
```
<!-- {: data-highlight="ollama run"} -->

**Opens an interactive chat.** Type after `>>>` and use `/bye` to exit. See [CLI reference](https://docs.ollama.com/cli.md#run-a-model).

### One-off prompt
<!-- {: .-snippet} -->

```bash
ollama run qwen3.5:0.8b "Why is the sky blue?"
```
<!-- {: data-highlight='"Why is the sky blue?"'} -->

**Answers a single question.** Ollama downloads the model first if it is missing. See [Quickstart](https://docs.ollama.com/quickstart.md#run-a-model-locally).

### Read from stdin
<!-- {: .-snippet} -->

```bash
echo "Why is the sky blue?" |
  ollama run qwen3.5:0.8b
```
<!-- {: data-highlight="|"} -->

**Pipes text as a prompt.** Useful in scripts and shell pipelines. See [CLI reference](https://docs.ollama.com/cli.md#run-a-model).

### JSON output
<!-- {: .-snippet} -->

```bash
ollama run qwen3.5:0.8b --format json \
  "List two colors"
```
<!-- {: data-highlight="--format json"} -->

**Constrains the answer to JSON.** The model must support structured output. See [Structured outputs](https://docs.ollama.com/capabilities/structured-outputs.md).

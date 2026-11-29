---
title: How to list Ollama models
link_title: List Ollama models
subtitle: Inspect local and loaded models
logo: { set: icon-park-outline, name: list }
category: Agents
layout: snippet
last_verified_with: "Ollama 0.40.16."
created_at: 2026-11-30
updated: 2026-11-30
tier: t3
links:
  - title: CLI reference
    url: https://docs.ollama.com/cli.md
  - title: List models API
    url: https://docs.ollama.com/api/tags.md
  - title: Ollama cheatsheet
    url: ./ollama
---

## Listing models
<!-- {: .-snippets} -->

### Local models
<!-- {: .-snippet} -->

```bash
ollama list
```
<!-- {: data-highlight="ollama list"} -->

**Lists downloaded models.** The table shows each model's name, ID, size, and modification time. See [CLI reference](https://docs.ollama.com/cli.md#list-models).

### Short alias
<!-- {: .-snippet} -->

```bash
ollama ls
```
<!-- {: data-highlight="ollama ls"} -->

**Runs the same command.** `ls` is an alias for `list` in the CLI. See [CLI reference](https://docs.ollama.com/cli.md#list-models).

### Loaded models
<!-- {: .-snippet} -->

```bash
ollama ps
```
<!-- {: data-highlight="ollama ps"} -->

**Shows what is in memory.** `PROCESSOR` reports GPU, CPU, or a split. See [FAQ](https://docs.ollama.com/faq.md#how-can-i-tell-if-my-model-was-loaded-onto-the-gpu).

### Model details
<!-- {: .-snippet} -->

```bash
ollama show qwen3.5:0.8b
```
<!-- {: data-highlight="ollama show"} -->

**Prints model metadata.** Add `--modelfile` to inspect the model's blueprint. See [show model details](https://docs.ollama.com/api-reference/show-model-details.md).

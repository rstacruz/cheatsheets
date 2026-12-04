---
title: How to list Ollama models
link_title: List Ollama models
subtitle: Inspect local and loaded models
logo: { set: icon-park-outline, name: list }
category: Agents
layout: snippet
parent: /ollama
description: "Run `ollama list` to show downloaded models, `ollama ps` for loaded ones, and `ollama show qwen3.5:0.8b` for details."
last_verified_with: "Ollama 0.40.21."
created_at: 2026-11-30
updated: 2026-11-30
last_verified_at: 2026-12-05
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

**Lists downloaded models.** Use it to check what is available locally. See [CLI reference](https://docs.ollama.com/cli.md#list-models).

### Alias for list
<!-- {: .-snippet} -->

```bash
ollama ls
```
<!-- {: data-highlight="ollama ls"} -->

**Alias for `list`.** Both names run the same command. See [CLI reference](https://docs.ollama.com/cli.md#list-models).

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

**Prints model metadata.** Add `--modelfile` to inspect the model's blueprint. See [Show model details](https://docs.ollama.com/api-reference/show-model-details.md).

---
title: How to create a custom Ollama model
link_title: Create Ollama model
subtitle: Build a custom model
logo: { set: icon-park-outline, name: file-text }
category: Agents
layout: snippet
parent: /ollama
description: "Add `FROM qwen3.5:0.8b` to a Modelfile, set `PARAMETER temperature 0.7`, then build with `ollama create assistant -f Modelfile`."
last_verified_with: "Ollama 0.40.21."
created_at: 2026-11-30
updated: 2026-11-30
last_verified_at: 2026-12-05
links:
  - title: Modelfile reference
    url: https://docs.ollama.com/modelfile.md
  - title: CLI reference
    url: https://docs.ollama.com/cli.md
  - title: Ollama cheatsheet
    url: ./ollama
---

## Building a model
<!-- {: .-snippets} -->

### Write a Modelfile
<!-- {: .-snippet} -->

```text
FROM qwen3.5:0.8b
SYSTEM """You are a concise assistant."""
PARAMETER temperature 0.7
```
<!-- {: data-highlight="FROM; SYSTEM; PARAMETER"} -->

**Defines the base and behavior.** `FROM` is required; `SYSTEM` sets the system message. See [Modelfile reference](https://docs.ollama.com/modelfile.md).

### Set parameters
<!-- {: .-snippet} -->

```text
PARAMETER num_ctx 8192
PARAMETER stop "END"
```
<!-- {: data-highlight="num_ctx; stop"} -->

**Tunes generation.** Each `PARAMETER` line takes a name and a value. See [Parameters](https://docs.ollama.com/modelfile.md#parameter).

### Create the model
<!-- {: .-snippet} -->

```bash
ollama create assistant -f Modelfile
```
<!-- {: data-highlight="ollama create"} -->

**Builds a local model.** Try it with `ollama run assistant`. See [CLI reference](https://docs.ollama.com/cli.md#create-a-customized-model).

### Inspect the model
<!-- {: .-snippet} -->

```bash
ollama show --modelfile assistant
```
<!-- {: data-highlight="--modelfile"} -->

**Prints the generated blueprint.** Copy it as a starting point for another model. See [Modelfile reference](https://docs.ollama.com/modelfile.md#notes).


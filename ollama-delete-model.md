---
title: How to delete an Ollama model
link_title: Delete Ollama model
subtitle: Remove local model weights
logo: { set: icon-park-outline, name: delete }
category: Agents
layout: snippet
last_verified_with: "Ollama 0.40.16."
created_at: 2026-11-30
updated: 2026-11-30
tier: t3
links:
  - title: CLI reference
    url: https://docs.ollama.com/cli.md
  - title: Delete a model API
    url: https://docs.ollama.com/api/delete.md
  - title: Ollama cheatsheet
    url: ./ollama
---

## Deleting models
<!-- {: .-snippets} -->

### Remove a model
<!-- {: .-snippet} -->

```bash
ollama rm gemma4:e2b
```
<!-- {: data-highlight="ollama rm"} -->

**Deletes local weights.** The model disappears from `ollama list` and frees disk space. See [CLI reference](https://docs.ollama.com/cli.md#remove-a-model).

### Remove several
<!-- {: .-snippet} -->

```bash
ollama rm llama3.2 qwen3.5:2b
```
<!-- {: data-highlight="llama3.2; qwen3.5:2b"} -->

**Removes multiple tags.** `rm` accepts one or more model names. See [CLI reference](https://docs.ollama.com/cli.md#remove-a-model).

### Delete through the API
<!-- {: .-snippet} -->

```bash
curl -X DELETE \
  http://localhost:11434/api/delete \
  -d '{"model":"gemma4:e2b"}'
```
<!-- {: data-highlight="/api/delete"} -->

**Calls the local server.** Creating and deleting models requires a local Ollama server. See [Delete a model](https://docs.ollama.com/api/delete.md).

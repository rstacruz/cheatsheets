---
title: How to run the Ollama server
link_title: Run Ollama server
subtitle: Start and configure the API
logo: { set: icon-park-outline, name: terminal }
category: Agents
layout: snippet
parent: /ollama
description: "Run `ollama serve` to start the local API on 127.0.0.1:11434, or use `OLLAMA_HOST=0.0.0.0:11434 ollama serve` to expose it."
last_verified_with: "Ollama 0.40.21."
created_at: 2026-11-30
updated: 2026-11-30
last_verified_at: 2026-12-05
links:
  - title: CLI reference
    url: https://docs.ollama.com/cli.md
  - title: Local FAQ
    url: https://docs.ollama.com/faq.md
  - title: Ollama cheatsheet
    url: ./ollama
---

## Running the server
<!-- {: .-snippets} -->

### Start the server
<!-- {: .-snippet} -->

```bash
ollama serve
```
<!-- {: data-highlight="ollama serve"} -->

**Starts the local API.** It listens on `127.0.0.1:11434` by default. See [CLI reference](https://docs.ollama.com/cli.md#start-ollama).

### Expose on the network
<!-- {: .-snippet} -->

```bash
OLLAMA_HOST=0.0.0.0:11434 ollama serve
```
<!-- {: data-highlight="OLLAMA_HOST"} -->

**Changes the bind address.** Anyone on the network can then reach the API. See [Local FAQ](https://docs.ollama.com/faq.md#how-can-i-expose-ollama-on-my-network).

### Move model storage
<!-- {: .-snippet} -->

```bash
OLLAMA_MODELS=/mnt/models ollama serve
```
<!-- {: data-highlight="OLLAMA_MODELS"} -->

**Stores weights elsewhere.** The server user must be able to write to the directory. See [Local FAQ](https://docs.ollama.com/faq.md#where-are-models-stored).

### Set context length
<!-- {: .-snippet} -->

```bash
OLLAMA_CONTEXT_LENGTH=8192 ollama serve
```
<!-- {: data-highlight="OLLAMA_CONTEXT_LENGTH"} -->

**Changes the default context window.** Individual requests can override it. See [Local FAQ](https://docs.ollama.com/faq.md#how-can-i-specify-the-context-window-size).

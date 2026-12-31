---
title: How to add a model provider in LangBot
link_title: LangBot model providers
subtitle: LLM and embedding models
logo: { set: icon-park-outline, name: robot-one }
category: Agents
layout: snippet
parent: /langbot
description: 'Add a model in LangBot with its name, provider, request URL, and API key; the first model you add becomes the default Chat model.'
last_verified_with: "LangBot 4.12.2, lbctl 0.6.12."
created_at: 2026-12-13
updated: 2026-12-13
last_verified_at: 2026-12-13
fragments:
  - "lbctl model list"
  - "lbctl model test"
  - "scan-models"
  - "Tool Use"
  - "ollama"
  - "lbctl provider"
  - "--type llm"
  - "embedding"
  - "rerank"
  - "Vision"
  - "chroma-built-in"
  - "Chat"
intro: |
  LangBot models come from providers such as OpenAI, Anthropic, DeepSeek, or a local Ollama server. This sheet covers adding, enabling, and testing one.
links:
  - title: Models guide
    url: https://langbot.app/docs/en/usage/models/readme
  - title: Supported providers
    url: https://langbot.app/docs/en/insight/features
---

## Model providers
<!-- {: .-snippets} -->

### Add the model
<!-- {: .-snippet} -->

```text
Models → Add model
Model Name: <your label>
Model Provider: <OpenAI, Anthropic, ...>
Request URL: <provider base URL>
API Key: <provider key>
```
<!-- {: data-highlight="Request URL"} -->

**Adds a model by provider.** For Anthropic, use base URL `https://api.anthropic.com` and a workspace-scoped key; Ollama and LM Studio run locally. See [Models](https://langbot.app/docs/en/usage/models/readme#custom-models).

### Enable capabilities
<!-- {: .-snippet} -->

```text
Vision: enable only if the model reads images
Tool Use: enable for MCP, sandbox tools, Skills
```
<!-- {: data-highlight="Tool Use"} -->

**Matches capabilities to the model.** Without Tool Use, bound MCP servers and sandbox tools never run, even when the Chat binds them. See [Models](https://langbot.app/docs/en/usage/models/readme#custom-models).

### Test the model
<!-- {: .-snippet} -->

```bash
lbctl provider scan-models <uuid> --type llm
lbctl model test <uuid> --type llm
```
<!-- {: data-highlight="lbctl model test"} -->

**Verifies the provider responds.** Scan discovers model IDs for providers like Anthropic; test sends one request through the saved model. See [Models](https://langbot.app/docs/en/usage/models/readme).

### List models
<!-- {: .-snippet} -->

```bash
lbctl model list --type llm
```
<!-- {: data-highlight="lbctl model list"} -->

**Lists configured models.** The first model you configure becomes the default Chat's model; later models are picked per Chat. See [Models](https://langbot.app/docs/en/usage/models/readme#custom-models).

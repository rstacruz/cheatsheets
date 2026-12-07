---
title: How to call the Ollama API
link_title: Call Ollama API
subtitle: Chat, generate, and list models
logo: { set: icon-park-outline, name: api }
category: Agents
layout: snippet
parent: /ollama
description: "Run `curl http://localhost:11434/api/chat` with a messages list to chat locally; the reply is in `message.content`."
last_verified_with: "Ollama 0.40.21."
created_at: 2026-11-30
updated: 2026-12-05
last_verified_at: 2026-12-05
links:
  - title: API introduction
    url: https://docs.ollama.com/api/introduction.md
  - title: Chat API
    url: https://docs.ollama.com/api/chat.md
  - title: Ollama cheatsheet
    url: ./ollama
---

## Calling the API
<!-- {: .-snippets} -->

### Chat request
<!-- {: .-snippet} -->

```bash
curl http://localhost:11434/api/chat \
  -H 'Content-Type: application/json' \
  -d '{
    "model": "qwen3.5:0.8b",
    "messages": [
      {"role": "user", "content": "Hi"}
    ],
    "stream": false
  }'
```
<!-- {: data-highlight="/api/chat"} -->

**Sends the message list.** The reply is in `message.content`; local models need no key. See [Chat API](https://docs.ollama.com/api/chat.md).

### Generate a completion
<!-- {: .-snippet} -->

```bash
curl http://localhost:11434/api/generate \
  -d '{"model":"qwen3.5:0.8b",
       "prompt":"Why is the sky blue?",
       "stream":false}'
```
<!-- {: data-highlight="/api/generate"} -->

**Uses one prompt.** Send `prompt` instead of a message list. See [Generate a response](https://docs.ollama.com/api/generate.md).

### Cloud API key
<!-- {: .-snippet} -->

```bash
export OLLAMA_API_KEY="your_key"
```
<!-- {: data-highlight="OLLAMA_API_KEY"} -->

**Exports the cloud API key.** Cloud calls send it as `Authorization: Bearer $OLLAMA_API_KEY`. See [API introduction](https://docs.ollama.com/api/introduction.md).

### List models
<!-- {: .-snippet} -->

```bash
curl http://localhost:11434/api/tags
```
<!-- {: data-highlight="/api/tags"} -->

**Returns model metadata.** Useful for checking what is downloaded. See [List models](https://docs.ollama.com/api/tags.md).

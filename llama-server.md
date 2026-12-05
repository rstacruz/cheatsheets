---
title: How to run the llama.cpp server
link_title: Run llama.cpp server
subtitle: Chat API and built-in UI
logo: { set: icon-park-outline, name: server }
category: Agents
layout: snippet
parent: /llama-cpp
description: 'Run `llama serve -m model.gguf --port 9931` to expose the OpenAI-compatible chat API and built-in chat UI.'
last_verified_with: "llama.cpp 1.1.0-dev (b12970)."
created_at: 2026-12-05
updated: 2026-12-05
links:
  - title: Server reference
    url: https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md
  - title: llama.cpp cheatsheet
    url: ./llama-cpp
---

## Serving
<!-- {: .-snippets} -->

### Start the server
<!-- {: .-snippet} -->

```bash
llama serve -m model.gguf --port 9931
```

**Serves the model.** It listens on `127.0.0.1:9931` with a chat UI at the root. See [Server reference](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md).

### Chat completions
<!-- {: .-snippet} -->

```bash
curl http://127.0.0.1:9931/v1/chat/completions \
  -H 'Content-Type: application/json' \
  -d '{"model":"model.gguf",
       "messages":[
         {"role":"user","content":"Hi"}],
       "max_tokens":32}'
```

**Returns a completion.** The reply is in `choices[0].message.content`. See [Server reference](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md).

### Set an alias
<!-- {: .-snippet} -->

```bash
llama serve -m model.gguf -a qwen
```

**Names the model.** Clients send `qwen` in the `model` field. See [Server reference](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md).

### Require a key
<!-- {: .-snippet} -->

```bash
llama serve -m model.gguf \
  --host 0.0.0.0 --api-key secret
```

**Protects the endpoint.** Clients send `Authorization: Bearer secret`; `0.0.0.0` exposes the API beyond loopback. See [Server reference](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md).

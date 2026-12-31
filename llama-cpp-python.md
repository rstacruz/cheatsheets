---
title: How to use llama.cpp in Python
link_title: llama.cpp in Python
subtitle: GGUF inference from Python
logo: { set: icon-park-outline, name: code }
category: Agents
layout: snippet
parent: /llama-cpp
description: 'Install `llama-cpp-python`, then use `Llama(model_path="model.gguf")` to run GGUF models from Python.'
last_verified_with: "llama-cpp-python 0.3.38."
created_at: 2026-12-05
updated: 2026-12-05
links:
  - title: Python bindings
    url: https://github.com/abetlen/llama-cpp-python
  - title: API reference
    url: https://llama-cpp-python.readthedocs.io/en/latest/api-reference/
  - title: llama.cpp cheatsheet
    url: ./llama-cpp
---

## Python bindings
<!-- {: .-snippets} -->

### Install
<!-- {: .-snippet} -->

```bash
pip install llama-cpp-python
```

**Installs the bindings.** Pre-built CPU and CUDA wheels are also available. See [Installation](https://github.com/abetlen/llama-cpp-python#installation).

### Generate text
<!-- {: .-snippet} -->

```python
from llama_cpp import Llama

llm = Llama(model_path="model.gguf",
            n_gpu_layers=-1, n_ctx=2048)
out = llm("Why now?", max_tokens=32)
print(out["choices"][0]["text"])
```

**Generates a completion.** `n_gpu_layers=-1` offloads all layers. See [High-level API](https://llama-cpp-python.readthedocs.io/en/latest/api-reference/#high-level-api).

### Chat
<!-- {: .-snippet} -->

```python
from llama_cpp import Llama

llm = Llama(model_path="model.gguf",
            n_gpu_layers=-1, n_ctx=2048)
out = llm.create_chat_completion(
  messages=[{"role": "user",
             "content": "Hi"}],
  max_tokens=32)
print(out["choices"][0]["message"]["content"])
```

**Sends a chat-formatted prompt.** The reply is in `message.content`. See [API reference](https://llama-cpp-python.readthedocs.io/en/latest/api-reference/#high-level-api).

### Serve
<!-- {: .-snippet} -->

```bash
python3 -m llama_cpp.server \
  --model model.gguf --port 8000
```

**Serves an API.** OpenAI-compatible routes are on port `8000`. See [Web server](https://llama-cpp-python.readthedocs.io/en/latest/server/).

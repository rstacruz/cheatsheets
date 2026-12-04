---
title: llama.cpp vs Ollama
link_title: llama.cpp vs Ollama
subtitle: Direct control or managed models
logo: { set: icon-park-outline, name: brain }
category: Agents
layout: snippet
parent: /llama-cpp
description: 'Use `llama cli -hf <repo>:<quant>` for direct GGUF control; use `ollama run <model>` for managed models and a daemon.'
last_verified_with: "llama.cpp 1.1.0-dev (b12970), Ollama 0.40.16."
created_at: 2026-12-05
updated: 2026-12-05
links:
  - title: llama.cpp cheatsheet
    url: ./llama-cpp
  - title: Ollama cheatsheet
    url: ./ollama
  - title: Ollama Modelfile
    url: https://docs.ollama.com/modelfile.md
---

## Choosing a runner
<!-- {: .-snippets} -->

### Run llama.cpp directly
<!-- {: .-snippet} -->

```bash
llama cli -hf \
  ggml-org/Qwen3.5-0.8B-GGUF:Q4_0
```

**Gives full flag control.** You pick the quant, context, and offload settings. See [CLI reference](https://github.com/ggml-org/llama.cpp/blob/master/tools/cli/README.md).

### Run Ollama
<!-- {: .-snippet} -->

```bash
ollama run qwen3.5:0.8b
```

**Manages the model for you.** Ollama pulls weights and runs a background server. See [Ollama CLI reference](https://docs.ollama.com/cli.md).

### Reuse a GGUF
<!-- {: .-snippet} -->

```text
FROM ./model-Q4_K_M.gguf
```

#### Create

```bash
ollama create local-qwen -f Modelfile
```

**Imports local weights.** `ollama create` wraps the GGUF in a Modelfile. See [Modelfile reference](https://docs.ollama.com/modelfile.md).

### Serve an API
<!-- {: .-snippet} -->

#### llama.cpp

```bash
llama serve -m model.gguf --port 9931
```

#### Ollama

```bash
ollama serve
```

**Offers compatible APIs.** Both expose OpenAI-compatible chat routes on their own ports. See [OpenAI compatibility](https://docs.ollama.com/api/openai-compatibility.md).

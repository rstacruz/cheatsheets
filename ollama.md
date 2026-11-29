---
title: Ollama
subtitle: Local LLM runner
logo: { set: icon-park-outline, name: robot }
category: Agents
created_at: 2026-11-30
updated: 2026-11-30
last_verified_at: 2026-11-30
last_verified_with: "Ollama 0.40.16."
tier: t1
fragments:
  - "ollama pull"
  - "ollama run"
  - "ollama ls"
  - "ollama rm"
  - "ollama cp"
  - "ollama ps"
  - "ollama serve"
  - "ollama show"
  - "-f Modelfile"
  - "FROM qwen3.5"
  - "SYSTEM"
  - "OLLAMA_HOST"
  - "OLLAMA_MODELS"
  - "/api/chat"
  - "/api/tags"
keywords:
  - Ollama commands
  - Local LLM
  - Model library
intro: |
  [Ollama](https://ollama.com/) runs open models locally and in the cloud. This reference covers the CLI, Modelfiles, server settings, GPU flags, and API endpoints.
links:
  - title: Ollama documentation
    url: https://docs.ollama.com/
  - title: CLI reference
    url: https://docs.ollama.com/cli.md
  - title: API reference
    url: https://docs.ollama.com/api/introduction.md
  - title: Model library
    url: https://ollama.com/search
---

## Get started

### Install

```bash
curl -fsSL https://ollama.com/install.sh | sh
```
<!-- {: data-highlight="install.sh"} -->

The script installs the CLI and server on macOS and Linux. On Windows, run the [OllamaSetup.exe](https://ollama.com/download) installer and use `ollama` in `cmd` or PowerShell.

See: [Linux install](https://docs.ollama.com/linux.md), [Windows install](https://docs.ollama.com/windows.md)

### Run a model

#### Interactive

```bash
ollama run gemma4:e2b
```
<!-- {: data-highlight="ollama run"} -->

#### One-off prompt

```bash
ollama run qwen3.5:0.8b "Why is the sky blue?"
```
<!-- {: data-highlight="ollama run"} -->

Both download a missing model first. In the interactive chat, type after `>>>` and use `/bye` to exit.

See: [CLI reference](https://docs.ollama.com/cli.md#run-a-model), [Quickstart](https://docs.ollama.com/quickstart.md#run-a-model-locally)

### Pull a model

```bash
ollama pull qwen3.5
```
<!-- {: data-highlight="ollama pull"} -->

Model names use `name:tag`; the tag defaults to `latest`. Pulling downloads weights without starting a chat.

See: [Download a model](https://docs.ollama.com/cli.md#download-a-model)

## Manage models

### List local models

```bash
ollama list
```
<!-- {: data-highlight="ollama list"} -->

Lists downloaded models; `ollama ls` is an alias.

See: [List models](https://docs.ollama.com/cli.md#list-models)

### Show model details

```bash
ollama show qwen3.5:0.8b
```
<!-- {: data-highlight="ollama show"} -->

Add `--modelfile`, `--parameters`, or `--license` to inspect a specific part of the model.

See: [Show model details](https://docs.ollama.com/api-reference/show-model-details.md)

### Copy and remove

#### Copy

```bash
ollama cp qwen3.5:0.8b qwen3.5:backup
```
<!-- {: data-highlight="ollama cp"} -->

#### Remove

```bash
ollama rm qwen3.5:backup
```
<!-- {: data-highlight="ollama rm"} -->

`cp` gives a model another name; `rm` deletes local weights and frees disk space.

See: [Remove a model](https://docs.ollama.com/cli.md#remove-a-model)

### Loaded models

#### List loaded

```bash
ollama ps
```
<!-- {: data-highlight="ollama ps"} -->

#### Unload

```bash
ollama stop qwen3.5:0.8b
```
<!-- {: data-highlight="ollama stop"} -->

`ps` shows the processor split and expiry time; `stop` unloads a model without deleting it.

See: [FAQ](https://docs.ollama.com/faq.md#how-can-i-tell-if-my-model-was-loaded-onto-the-gpu)

## Serve locally

### Start the server

```bash
ollama serve
```
<!-- {: data-highlight="ollama serve"} -->

On macOS and Windows the desktop app starts the server; on Linux this command serves the API on `127.0.0.1:11434`.

See: [Start Ollama](https://docs.ollama.com/cli.md#start-ollama)

### Bind address and storage

```bash
OLLAMA_HOST=0.0.0.0:11434 \
OLLAMA_MODELS=/mnt/models \
ollama serve
```
<!-- {: data-highlight="OLLAMA_HOST; OLLAMA_MODELS"} -->

#### Options

| Variable | Purpose |
| --- | --- |
| `OLLAMA_HOST` | Bind address; `0.0.0.0` exposes the API on your network |
| `OLLAMA_MODELS` | Directory for downloaded models |
| `OLLAMA_KEEP_ALIVE` | How long models stay loaded after a request |
| `OLLAMA_CONTEXT_LENGTH` | Default context window |
| `OLLAMA_ORIGINS` | Extra allowed browser origins |
| `OLLAMA_NO_CLOUD` | Disable cloud models and web search |

Set these in the server environment; systemd users can add them with `systemctl edit ollama`.

See: [Configuring the server](https://docs.ollama.com/faq.md#how-do-i-configure-ollama-server)

### GPU selection

```bash
CUDA_VISIBLE_DEVICES=0 ollama serve
```
<!-- {: data-highlight="CUDA_VISIBLE_DEVICES"} -->

#### GPU variables

| Variable | Selects |
| --- | --- |
| `CUDA_VISIBLE_DEVICES` | NVIDIA GPU IDs or UUIDs |
| `ROCR_VISIBLE_DEVICES` | AMD ROCm GPU IDs |
| `GGML_VK_VISIBLE_DEVICES` | Vulkan GPU IDs |
| `OLLAMA_FLASH_ATTENTION` | Set `1` to enable flash attention |
| `OLLAMA_KV_CACHE_TYPE` | K/V cache quantization, e.g. `q8_0` |
| `OLLAMA_SCHED_SPREAD` | Set `1` to spread across GPUs |
| `OLLAMA_GPU_OVERHEAD` | Reserve VRAM per GPU (bytes) |

Use an invalid ID such as `-1` to force CPU; check placement with `ollama ps`.

See: [Hardware support](https://docs.ollama.com/gpu.md)

## Customize models

### Modelfile

#### Example

```text
FROM qwen3.5:0.8b
SYSTEM """You are a concise assistant."""
PARAMETER temperature 0.7
```
<!-- {: data-highlight="FROM; SYSTEM"} -->

#### Create

```bash
ollama create assistant -f Modelfile
```
<!-- {: data-highlight="ollama create"} -->

`ollama show --modelfile assistant` prints the generated blueprint.

See: [Modelfile reference](https://docs.ollama.com/modelfile.md)

### Parameters

```text
PARAMETER temperature 0.7
PARAMETER num_ctx 8192
PARAMETER stop "END"
```
<!-- {: data-highlight="PARAMETER"} -->

#### Common parameters

| Parameter | Meaning |
| --- | --- |
| `temperature` | Creativity; lower is more focused |
| `num_ctx` | Context window in tokens |
| `top_p` | Nucleus sampling threshold |
| `top_k` | Candidate token count |
| `seed` | Reproduce a generation |
| `stop` | Stop sequence, repeatable |
| `num_predict` | Maximum generated tokens |

Each parameter takes its own line; repeat `stop` for multiple stop sequences.

See: [Parameters](https://docs.ollama.com/modelfile.md#parameter)

## Use the API

### Chat completions

```bash
curl http://localhost:11434/api/chat \
  -H 'Content-Type: application/json' \
  -d '{
    "model": "qwen3.5:0.8b",
    "messages": [
      {"role": "user", "content": "Why is the sky blue?"}
    ],
    "stream": false
  }'
```
<!-- {: data-highlight="/api/chat"} -->

The answer is in `message.content`; drop `"stream": false` to receive JSON chunks.

See: [Chat API](https://docs.ollama.com/api/chat.md)

### Endpoints

```bash
curl http://localhost:11434/api/tags
```
<!-- {: data-highlight="/api/tags"} -->

#### Common endpoints

| Endpoint | Purpose |
| --- | --- |
| `POST /api/chat` | Chat with message history |
| `POST /api/generate` | Complete a single prompt |
| `POST /api/embed` | Generate embeddings |
| `GET /api/tags` | List local models |
| `GET /api/ps` | List loaded models |
| `GET /api/version` | Server version |

Local requests need no key; cloud requests use `https://ollama.com/api` with `Authorization: Bearer $OLLAMA_API_KEY`.

See: [API introduction](https://docs.ollama.com/api/introduction.md)

### Python library

#### Install

```bash
pip install ollama
```

#### Chat

```python
from ollama import chat

response = chat(
    model='qwen3.5:0.8b',
    messages=[{'role': 'user', 'content': 'Hi'}]
)
print(response.message.content)
```
<!-- {: data-highlight="chat("} -->

The same calls work against a local server or the hosted API.

See: [ollama-python](https://github.com/ollama/ollama-python)

## Also see

- [Claude Code cheatsheet](./claude-code)
- [Codex cheatsheet](./codex)
- [Python cheatsheet](./python)

- [Install Ollama](./ollama-install)
- [Run Ollama model](./ollama-run-prompt)
- [List Ollama models](./ollama-list-models)
- [Delete Ollama model](./ollama-delete-model)
- [Run Ollama server](./ollama-serve)
- [Select Ollama GPU](./ollama-gpu)
- [Create Ollama model](./ollama-modelfile)
- [Call Ollama API](./ollama-api)

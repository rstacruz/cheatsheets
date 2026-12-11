---
title: llama.cpp
seo_title: llama.cpp cheatsheet — CLI, server, quantize, Python
subtitle: Local LLM inference engine
logo: { set: icon-park-outline, name: brain }
category: Local LLMs
created_at: 2026-12-05
updated: 2026-12-05
last_verified_at: 2026-12-05
last_verified_with: "llama.cpp 1.1.0-dev (b12970)."
tier: t2
fragments:
  - "llama cli"
  - "llama serve"
  - "llama download"
  - "-hf ggml-org/"
  - "-p \"Why now?\""
  - "-n 64"
  - "-ngl all"
  - "--list-devices"
  - "--port 9931"
  - "--api-key"
  - "/v1/chat/"
  - "llama quantize"
  - "Q4_K_M"
  - "Q8_0"
  - "n_gpu_layers"
  - "Llama("
  - "-c 8192"
  - "-np 4"
keywords:
  - llama.cpp
  - GGUF
  - local LLM
  - llama-server
intro: |
  [llama.cpp](https://github.com/ggml-org/llama.cpp) runs GGUF models on CPUs and GPUs. This reference covers the `llama` CLI, server, quantization, offload, and Python bindings.
links:
  - title: llama.cpp repository
    url: https://github.com/ggml-org/llama.cpp
  - title: CLI reference
    url: https://github.com/ggml-org/llama.cpp/blob/master/tools/cli/README.md
  - title: Server reference
    url: https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md
  - title: llama.app downloads
    url: https://llama.app/
---

## Run a model

### Install

```bash
# macOS and Linux
curl -LsSf https://llama.app/install.sh | sh
```

```bash
# Windows (PowerShell)
irm https://llama.app/install.ps1 | iex
```

On macOS and Linux the installer puts `llama` in `~/.local/bin`; on Windows it installs to `%LOCALAPPDATA%\Microsoft\WindowsApps`. Older builds ship separate `llama-cli` and `llama-server` binaries.

See: [llama.app](https://llama.app/), [Build from source](https://github.com/ggml-org/llama.cpp/blob/master/docs/build.md)

### Download a model

```bash
llama download -hf ggml-org/Qwen3.5-0.8B-GGUF:Q4_0
```
<!-- {: data-highlight="llama download"} -->

The suffix picks a quant; omit it to use `Q4_K_M` when the repo ships one. With `-hf`, `llama cli` and `llama serve` also fetch a missing model on first use.

See: [Model download options](https://github.com/ggml-org/llama.cpp/blob/master/tools/cli/README.md)

### Chat in the terminal

#### Interactive

```bash
llama cli -hf ggml-org/Qwen3.5-0.8B-GGUF:Q4_0
```
<!-- {: data-highlight="llama cli"} -->

#### One-off prompt

```bash
llama cli -hf ggml-org/Qwen3.5-0.8B-GGUF:Q4_0 \
  -p "Why now?" -n 64 -st
```
<!-- {: data-highlight="-p"} -->

`-st` exits after one answer; without it the prompt opens a chat. In chat, `/exit` quits, `/regen` retries, and `/clear` resets the history.

See: [CLI reference](https://github.com/ggml-org/llama.cpp/blob/master/tools/cli/README.md)

## Serve an API

### Start the server

```bash
llama serve -hf ggml-org/Qwen3.5-0.8B-GGUF:Q4_0 \
  --port 9931 -a qwen
```
<!-- {: data-highlight="llama serve"} -->

The server listens on `127.0.0.1:9931` by default and includes a chat UI at the root URL. `-a` sets the model name clients send.

See: [Server reference](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md)

### Chat completions

```bash
curl http://127.0.0.1:9931/v1/chat/completions \
  -H 'Content-Type: application/json' \
  -d '{
    "model": "qwen",
    "messages": [{"role": "user", "content": "Why now?"}],
    "max_tokens": 64
  }'
```
<!-- {: data-highlight="/v1/chat/completions"} -->

The reply is in `choices[0].message.content`. Local requests need no API key; `GET /health` reports server status.

See: [Server API](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md)

### Expose and protect

```bash
llama serve -m model.gguf --host 0.0.0.0 \
  --port 9931 --api-key secret
```
<!-- {: data-highlight="--host 0.0.0.0; --api-key"} -->

#### Options

| Flag | Purpose |
| --- | --- |
| `--host` | Bind address; `0.0.0.0` exposes the API on your network |
| `--port` | Listen port; defaults to `9931` |
| `--api-key` | Require a bearer token |
| `-c` | Context tokens; `0` uses the model default |
| `-np` | Parallel slots; `-1` picks automatically |
| `--metrics` | Enable the Prometheus metrics endpoint |
| `-a` | Alias reported to API clients |

Keep the server on loopback unless you set a key and trust the network.

See: [Server options](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md)

## Pick a quant

### Quant types

| Type | Trade-off |
| --- | --- |
| `Q4_K_M` | Default choice; around 4.9 bpw |
| `Q5_K_M` | Higher quality; around 5.7 bpw |
| `Q6_K` | Near-lossless; around 6.6 bpw |
| `Q8_0` | 8-bit; minimal quality loss |
| `IQ2_XXS` | Very small; around 2.1 bpw |
| `BF16` | Unquantized training precision |

Lower bit widths save disk, RAM, and bandwidth at some accuracy cost.

See: [Quantization guide](https://github.com/ggml-org/llama.cpp/blob/master/tools/quantize/README.md#quantize)

### Convert and quantize

#### Convert

```bash
python convert_hf_to_gguf.py \
  --outfile model-bf16.gguf --outtype bf16 \
  --remote <org>/<model>
```
<!-- {: data-highlight="convert_hf_to_gguf.py"} -->

#### Quantize

```bash
llama quantize model-bf16.gguf \
  model-Q4_K_M.gguf Q4_K_M
```
<!-- {: data-highlight="llama quantize"} -->

`--dry-run` prints the resulting size without writing a file; `--imatrix file` improves quality at low bit widths.

See: [Quantization guide](https://github.com/ggml-org/llama.cpp/blob/master/tools/quantize/README.md)

## Offload to GPU

### List devices

```bash
llama cli --list-devices
```
<!-- {: data-highlight="--list-devices"} -->

#### Output on a CPU-only machine

```text
Available devices:
  (none)
```

Backends are selected at build time, so Vulkan, CUDA, and Metal builds report different devices.

See: [Build options](https://github.com/ggml-org/llama.cpp/blob/master/docs/build.md)

### Offload layers

![-ngl 40 keeps the early layers in system RAM and puts the last 40 layers in GPU VRAM; tokens pass through the RAM layers first.](/assets/illustrations/llama-cpp-offload.svg "Last 40 layers in VRAM, the rest in RAM.")
<!-- {: .-figure } -->

```bash
llama cli -m model.gguf -ngl 40 -c 8192
```
<!-- {: data-highlight="-ngl 40"} -->

`-ngl` puts that many layers in VRAM; `all` offloads as many as fit and `auto` picks a fitting count. `--fit` adjusts unset sizes to device memory.

See: [Multi-GPU usage](https://github.com/ggml-org/llama.cpp/blob/master/docs/multi-gpu.md)

### Split across GPUs

```bash
llama cli -m model.gguf -ngl all \
  -ts 3,1 -sm layer
```
<!-- {: data-highlight="-ts 3,1; -sm layer"} -->

#### Options

| Flag | Purpose |
| --- | --- |
| `-ts` | Portion of the model per GPU, e.g. `3,1` |
| `-sm` | `layer`, `row`, or `tensor` split mode |
| `-mg` | Main GPU for `-sm none`, or results/KV for `-sm row` |
| `-fa` | Flash attention: `on`, `off`, or `auto` |

`-sm layer` pipelines contiguous layer ranges; `row` splits weights by rows (deprecated); `tensor` splits weights and KV across GPUs (experimental).

See: [Multi-GPU usage](https://github.com/ggml-org/llama.cpp/blob/master/docs/multi-gpu.md)

## Use Python bindings

### Install bindings

#### Default

```bash
pip install llama-cpp-python
```

#### Pre-built wheel

```bash
pip install llama-cpp-python \
  --extra-index-url https://abetlen.github.io/llama-cpp-python/whl/cpu
```

The default install builds llama.cpp from source; the extra index offers pre-built CPU and CUDA wheels.

See: [Installation](https://github.com/abetlen/llama-cpp-python#installation)

### Generate text

```python
from llama_cpp import Llama

llm = Llama(model_path="model.gguf", n_gpu_layers=-1, n_ctx=2048)
out = llm("Why now?", max_tokens=32)
print(out["choices"][0]["text"])
```
<!-- {: data-highlight="Llama("} -->

`n_gpu_layers=-1` offloads all layers; the completion text is in `choices[0].text`. `create_completion` is an alias for the call.

See: [High-level API](https://llama-cpp-python.readthedocs.io/en/latest/api-reference/#high-level-api)

### Serve from Python

#### Add the server extra

```bash
pip install 'llama-cpp-python[server]'
```

#### Run

```bash
python3 -m llama_cpp.server \
  --model model.gguf --port 8000
```
<!-- {: data-highlight="llama_cpp.server"} -->

The server exposes OpenAI-compatible routes on port `8000`, with Swagger docs at `/docs`.

See: [Web server](https://llama-cpp-python.readthedocs.io/en/latest/server/)

## Also see

- [Ollama cheatsheet](./ollama)
- [Call the Ollama API](./ollama-api)

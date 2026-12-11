---
title: Unsloth
subtitle: LLM fine-tuning and local serving
logo: { set: icon-park-outline, name: flask }
category: Python
tier: t2
created_at: 2026-12-09
updated: 2026-12-09
last_verified_at: 2026-12-09
last_verified_with: "Unsloth 2026.12.5, Desktop 0.1.931-beta."
fragments:
  - "unsloth studio"
  - "unsloth start"
  - "unsloth run"
  - "unsloth train"
  - "unsloth export"
  - "start claude"
  - "start codex"
  - "--lean"
  - "--model"
  - ":UD-IQ4_XS"
  - "-H 0.0.0.0"
  - "-p 8888"
  - "--no-launch"
  - "--context-length"
  - "--persist"
  - "--format gguf"
  - "q4_k_m"
  - "q8_0"
  - "gguf_packed=True"
keywords: [Unsloth, fine-tuning, LoRA, GGUF, local LLM]
intro: |
  [Unsloth](https://unsloth.ai/) runs and fine-tunes LLMs locally. This reference covers Desktop, coding agents, GGUF training and export, API and LAN serving.
links:
  - title: Unsloth documentation
    url: https://unsloth.ai/docs
  - title: Unsloth Start
    url: https://unsloth.ai/docs/integrations/unsloth-start
  - title: API and LAN serving
    url: https://unsloth.ai/docs/basics/api
  - title: GitHub repository
    url: https://github.com/unslothai/unsloth
---

## Get started

### Install

#### macOS, Linux, WSL

```sh
curl -fsSL https://unsloth.ai/install.sh | sh
```

#### Windows

```powershell
irm https://unsloth.ai/install.ps1 | iex
```

Re-run either command to update the local Studio install.

See: [Installation](https://unsloth.ai/docs/get-started/install)

### Desktop

#### macOS

```sh
brew install --cask unsloth
```

#### Windows

```powershell
winget install --id UnslothAI.Unsloth -e
```

Desktop is also available as a [download](https://unsloth.ai/download) for macOS, Windows, and Linux. Pick a model in Model hub to start chatting.

See: [Unsloth Desktop](https://unsloth.ai/docs/desktop)

### Launch Studio

```sh
unsloth studio
```
<!-- {: data-highlight="unsloth studio"} -->

Open `http://127.0.0.1:8888` and set a password on first launch.

See: [Studio quickstart](https://unsloth.ai/docs/new/studio/start)

## Start an agent

### Connect a coding agent

```sh
unsloth start claude
```
<!-- {: data-highlight="unsloth start claude"} -->

Run this from your project folder. Unsloth sets the endpoint, key, and model for this launch only; it does not edit the agent's normal config.

See: [Unsloth Start](https://unsloth.ai/docs/integrations/unsloth-start)

### Use lean mode

```sh
unsloth start claude --lean
unsloth start codex --lean
```
<!-- {: data-highlight="--lean"} -->

Claude Code gets Bash, Read, Edit, and Write; Codex skips web search, image viewing, and agent delegation. Codex lean needs version 0.147.0 or newer.

See: [Lean mode](https://github.com/unslothai/unsloth/pull/20842)

### Pick a model

```sh
unsloth start claude \
  --model unsloth/Qwen4-35B-A3B-GGUF:UD-IQ4_XS
```
<!-- {: data-highlight="--model"} -->

A quant is a precision level: smaller quants use less memory but can lose accuracy. The `:UD-IQ4_XS` suffix selects one; `--model` can start a local server if Studio is not running.

See: [Load a model](https://unsloth.ai/docs/integrations/unsloth-start)

## Sessions
<!-- {: .-three-column} -->

### Resume Claude Code

```sh
unsloth start claude --continue
```
<!-- {: data-highlight="--continue"} -->

Claude Code uses its normal session store, so it needs no `--persist`.

See: [Sessions and persist](https://unsloth.ai/docs/integrations/unsloth-start)

### Resume Codex

#### First launch

```sh
unsloth start codex --persist
```
<!-- {: data-highlight="--persist"} -->

#### Resume

```sh
unsloth start codex --persist \
  resume --last
```
<!-- {: data-highlight="--persist"} -->

Use `--persist` on the first launch and again when returning; its managed Codex home is temporary otherwise.

See: [Sessions and persist](https://unsloth.ai/docs/integrations/unsloth-start)

### Preview the launch

```sh
unsloth start claude --no-launch
```
<!-- {: data-highlight="--no-launch"} -->

Prints the generated environment and command instead of running the agent. The output contains credentials, so keep it out of logs.

See: [Command options](https://unsloth.ai/docs/integrations/unsloth-start)

## Serve models

### Run a GGUF

```sh
unsloth run \
  --model unsloth/gemma-4-26B-A4B-it-GGUF:UD-Q4_K_XL
```
<!-- {: data-highlight="unsloth run"} -->

The CLI prints the endpoint URL and generated `sk-unsloth-…` key when the model finishes loading.

See: [API quickstart](https://unsloth.ai/docs/basics/api)

### Check the endpoint

```sh
curl http://localhost:8888/v1/models \
  -H 'Authorization: Bearer sk-unsloth-…'
```
<!-- {: data-highlight="/v1/models"} -->

`GET /v1/models` lists loaded model IDs; chat uses `POST /v1/chat/completions` or `POST /v1/messages`.

See: [Endpoints](https://unsloth.ai/docs/basics/api)

### Serve on the LAN

```sh
unsloth studio -H 0.0.0.0 -p 8888
```
<!-- {: data-highlight="-H 0.0.0.0"} -->

Other devices open `http://<your-ip>:8888`. Add `--disable-tools`: LAN traffic is plain HTTP and server-side tools run as your user.

See: [LAN access](https://unsloth.ai/docs/basics/lan)

### Serve over HTTPS

```sh
unsloth studio --secure
```
<!-- {: data-highlight="--secure"} -->

Publishes a free Cloudflare HTTPS URL while keeping the raw port on localhost. SSE streaming does not survive the tunnel.

See: [Remote access](https://unsloth.ai/docs/basics/how-to-serve-local-llms-anywhere-secure-remote-access-with-cloudflare-and-unsloth)

### Server flags

| Flag                 | Meaning                      |
| -------------------- | ---------------------------- |
| `-H, --host ADDR`    | Bind host, default `127.0.0.1` |
| `-p, --port N`       | Port, default `8888`         |
| `--api-only`         | Serve the API without the UI |
| `--disable-tools`    | Turn off server-side tools   |
| `--secure`           | Cloudflare HTTPS, loopback   |
| `--cloudflare`       | Public URL with non-loopback bind |
<!-- {: .-headers} -->

See: [API options](https://unsloth.ai/docs/basics/api)

## Train and export

### Train a LoRA

```sh
unsloth train \
  --model unsloth/Llama-3.1-8B-bnb-4bit \
  --dataset yahma/alpaca-cleaned \
  --training-type lora \
  --output-dir ./outputs
```
<!-- {: data-highlight="unsloth train"} -->

Start with LoRA or QLoRA; full fine-tuning needs far more VRAM.

See: [Fine-tuning guide](https://unsloth.ai/docs/get-started/fine-tuning-llms-guide)

### Train a GGUF

```python
FastLanguageModel.from_pretrained(
    "models/Qwen3-0.6B-Q4_K_M",
    gguf_file="model.gguf",
    gguf_packed=True,
    load_in_4bit=False,
)
```
<!-- {: data-highlight="gguf_packed=True"} -->

GGUF training is LoRA-only and needs CUDA or ROCm; it is not available on Macs.

See: [GGUF training](https://github.com/unslothai/unsloth/pull/20872)

### Export a GGUF

#### List checkpoints

```sh
unsloth list-checkpoints --outputs-dir ./outputs
```
<!-- {: data-highlight="list-checkpoints"} -->

#### Export

```sh
unsloth export ./outputs/checkpoint-100 ./export-gguf \
  --format gguf --quantization q4_k_m
```
<!-- {: data-highlight="--format gguf"} -->

Use a checkpoint path printed by `list-checkpoints`. `q4_k_m` is the default; `q5_k_m`, `q8_0`, and `f16` are also available.

See: [Saving to GGUF](https://unsloth.ai/docs/basics/inference-and-deployment/saving-to-gguf)

### Save from Python

```python
model.save_pretrained_gguf(
    "gguf_model", tokenizer,
    quantization_method="q4_k_m",
)
```
<!-- {: data-highlight="save_pretrained_gguf("} -->

Use the same chat template and EOS token as training, or exports may produce gibberish.

See: [Saving to GGUF](https://unsloth.ai/docs/basics/inference-and-deployment/saving-to-gguf)

## Agent reference

### Supported agents

| Command                    | Agent           |
| -------------------------- | --------------- |
| `unsloth start claude`     | Claude Code     |
| `unsloth start codex`      | OpenAI Codex    |
| `unsloth start vscode`     | VS Code Copilot |
| `unsloth start dsh`        | DeepSeek Harness |
| --- | --- |
| `unsloth start opencode`   | OpenCode        |
| `unsloth start hermes`     | Hermes Agent    |
| `unsloth start openclaw`   | OpenClaw        |
| `unsloth start pi`         | Pi              |
<!-- {: .-headers} -->

See: [Agent list](https://unsloth.ai/docs/integrations/unsloth-start)

### Start flags

| Flag                    | Meaning                     |
| ----------------------- | --------------------------- |
| `--context-length N`    | Requested context length    |
| `--gguf-variant NAME`   | Quantization variant        |
| `--api-key KEY`         | Key for a remote server     |
| `--serve` / `--no-serve` | Allow or prevent auto start |
| `--yolo`                | Agent trust mode            |
| `--lean`                | Shorter prompts and tools   |
<!-- {: .-headers} -->

See: [Flags and options](https://unsloth.ai/docs/integrations/unsloth-start)

## Also see

<!-- {: .-one-column} -->

- [OpenAI Codex cheatsheet](./codex)
- [llama.cpp cheatsheet](./llama-cpp)
- [Ollama cheatsheet](./ollama)
- [PyTorch cheatsheet](./pytorch)

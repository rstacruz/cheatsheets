---
title: Magnitude
subtitle: Local model runner
category: Apps
tier: t1
created_at: 2026-12-09
updated: 2026-12-09
last_verified_at: 2026-12-09
last_verified_with: "Magnitude CLI 0.3.20."
logo: { set: icon-park-outline, name: cpu }
fragments:
  - "magnitude serve"
  - "magnitude status"
  - "app open"
  - "models list"
  - "models pull"
  - "models families"
  - "models recommend"
  - "models load"
  - "hardware"
  - "connect codex"
  - "connections sync"
  - "--set-model"
  - "--install-skill"
  - "/inference/v1"
  - "--json"
  - "--limit"
intro: |
  [Magnitude](https://magnitude.dev/) runs open models on your own hardware and exposes a local OpenAI-compatible API for agents.
keywords: [Magnitude, local inference, GGUF, agent, OpenAI-compatible API]
links:
  - title: Magnitude documentation
    url: https://docs.magnitude.dev/
  - title: CLI reference
    url: https://docs.magnitude.dev/reference
  - title: Docker installation
    url: https://docs.magnitude.dev/installation/docker
---

## Install

### CLI only

#### macOS and Linux

```bash
curl -fsSL https://magnitude.dev/install.sh | sh
```

#### Windows

```powershell
irm https://magnitude.dev/install.ps1 | iex
```

Installs to `~/.magnitude/cli` with no administrator rights; open a new shell to use `magnitude`.

See: [CLI-only install](https://docs.magnitude.dev/installation/cli-only)

### Docker

```sh
docker run -d --name magnitude --restart unless-stopped \
  -p 10100:10100 -v magnitude:/data \
  magnitudedev/magnitude
```

Keep `-v magnitude:/data`; it holds models, settings, and the network key.

See: [Docker](https://docs.magnitude.dev/installation/docker)

## Everyday use
<!-- {: .-three-column} -->

### Serve

```sh
magnitude serve
```
<!-- {: data-highlight="magnitude serve"} -->

Runs in the foreground until Ctrl+C; hardware, model, and connection commands need it.

See: [Run Magnitude](https://docs.magnitude.dev/reference#run-magnitude)

### Check status

```sh
magnitude status
```
<!-- {: data-highlight="magnitude status"} -->

Reports the service, version, address, and active model without launching Magnitude.

See: [Run Magnitude](https://docs.magnitude.dev/reference#run-magnitude)

### Open the app

```sh
magnitude app open
```
<!-- {: data-highlight="magnitude app open"} -->

Opens `http://127.0.0.1:10100` in a browser while the service runs.

See: [CLI-only install](https://docs.magnitude.dev/installation/cli-only)

### Check the API

```sh
curl 127.0.0.1:10100/inference/v1/models
```
<!-- {: data-highlight="/inference/v1/models"} -->

On a native install, an empty model list means the API is up; Docker needs the network key.

See: [API overview](https://docs.magnitude.dev/api/overview)

### Connect an agent

```sh
magnitude connections connect codex
```
<!-- {: data-highlight="magnitude connections connect"} -->

Configures a supported agent to use Magnitude; download a model first.

See: [Integrations](https://docs.magnitude.dev/integrations/overview)

## Models

### Inspect hardware

```sh
magnitude hardware
```
<!-- {: data-highlight="magnitude hardware"} -->

Requires a running service; shows CPU, memory, and GPU availability before choosing a quant.

See: [Hardware](https://docs.magnitude.dev/hardware)

### Model families

```sh
magnitude models families
```
<!-- {: data-highlight="magnitude models families"} -->

#### Supported families

| Architectures | Family |
| --- | --- |
| `qwen35`, `qwen35moe`, `qwen4exp` | **Qwen 3.5–4** |
| `gemma4` | **Gemma 4** |
| `lfm2`, `lfm2moe`, `lfm3` | **LFM 2.5 and 3** |
| `nemotron_h_moe` | **Nemotron 3 and 3.5** |
| `muse-glimmer` | **Muse Glimmer** |
| --- | --- |
| `inkling2`, `inkling2_loop` | **Inkling 2** |
| `deepseek41` | **DeepSeek V4.1** |
| `glm5-next` | **GLM-5.3 Flash** |
| `ergo` | **Amazon Ergo** |
<!-- {: .-headers} -->

Fine-tunes of these families run too; check the CLI for the current list.

See: [Models](https://docs.magnitude.dev/models)

### Recommend and pull

#### Recommend

```sh
magnitude models recommend --limit 5
```
<!-- {: data-highlight="models recommend"} -->

#### Download

```sh
magnitude models pull "MODEL_ID"
```
<!-- {: data-highlight="models pull"} -->

A quant is a compressed copy of a model, chosen to fit your hardware; `pull` also takes Hugging Face links.

See: [Models](https://docs.magnitude.dev/models)

### Manage downloaded models

#### List

```sh
magnitude models list
```
<!-- {: data-highlight="models list"} -->

#### Load

```sh
magnitude models load "MODEL_ID"
```
<!-- {: data-highlight="models load"} -->

#### Stop

```sh
magnitude models stop
```
<!-- {: data-highlight="models stop"} -->

#### Remove a download

```sh
magnitude models rm "MODEL_ID"
```
<!-- {: data-highlight="models rm"} -->

`stop` unloads the active model without deleting it; `rm` removes a download.

See: [CLI reference](https://docs.magnitude.dev/reference)

### Search Hugging Face

```sh
magnitude models search "QUERY" --limit 10
```
<!-- {: data-highlight="models search"} -->

Results are limited to families Magnitude runs, with the recommended quant for this machine.

See: [CLI reference](https://docs.magnitude.dev/reference)

## Agent connections
<!-- {: .-three-column} -->

### Harness IDs

| ID | Agent |
| --- | --- |
| `pi` | **Pi** |
| `opencode` | **OpenCode** |
| `hermes` | **Hermes** |
| `openclaw` | **OpenClaw** |
| --- | --- |
| `codex` | **Codex** |
| `claude-code` | **Claude Code** |
| `oh-my-pi` | **Oh My Pi** |
| `cline` | **Cline** |
<!-- {: .-headers} -->

Pass one of these IDs to `connections connect`, `sync`, or `remove`.

See: [Integrations](https://docs.magnitude.dev/integrations/overview)

### Set model and skill

```sh
magnitude connections connect codex \
  --set-model MODEL_ID --install-skill
```
<!-- {: data-highlight="--set-model; --install-skill"} -->

`--set-model` selects a download; `--install-skill` installs or refreshes the agent's Magnitude skill.

See: [CLI reference](https://docs.magnitude.dev/reference)

### Sync and remove

#### Sync

```sh
magnitude connections sync codex
```
<!-- {: data-highlight="connections sync"} -->

#### Disconnect an agent

```sh
magnitude connections remove codex
```
<!-- {: data-highlight="connections remove"} -->

Sync refreshes one or all integrations; remove disconnects the agent.

See: [CLI reference](https://docs.magnitude.dev/reference)

### Run Codex

```sh
codex -c model_provider=magnitude \
  --model magnitude-local/MODEL_ID
```
<!-- {: data-highlight="model_provider=magnitude"} -->

Use the exact model ID; keep Magnitude running while Codex uses it.

See: [Codex integration](https://docs.magnitude.dev/integrations/codex)

## Inference API

### Base URLs

| Base URL | Client |
| --- | --- |
| `http://127.0.0.1:10100/inference/v1` | **OpenAI-compatible** |
| `http://127.0.0.1:10100/inference/anthropic` | **Anthropic-compatible** |
<!-- {: .-headers} -->

Clients append paths such as `/chat/completions`; use an exact `id` from the models endpoint.

See: [API overview](https://docs.magnitude.dev/api/overview)

### Chat completions

```sh
curl http://127.0.0.1:10100/inference/v1/chat/completions \
  -H 'Content-Type: application/json' \
  -d '{
    "model": "MODEL_ID",
    "messages": [{"role": "user", "content": "Hi"}]
  }'
```
<!-- {: data-highlight="/inference/v1/chat/completions"} -->

The reply is in `choices[0].message.content`; add `"stream": true` for server-sent events.

See: [Endpoints](https://docs.magnitude.dev/api/endpoints)

### Enable network access

```json
{
  "network": {
    "enabled": true,
    "bind": "100.64.1.5",
    "apiKey": "A_LONG_RANDOM_KEY"
  }
}
```
<!-- {: data-highlight="network"} -->

Set these in `~/.magnitude/config.json` and restart Magnitude; omit `bind` to serve every interface.

See: [Remote access](https://docs.magnitude.dev/api/network-access)

### Call a remote server

```sh
curl -H "Authorization: Bearer KEY" \
  http://ADDRESS:10100/inference/v1/models
```
<!-- {: data-highlight="Authorization: Bearer KEY"} -->

Native installs need no key on this computer; Docker's published port always requires one. Use a Bearer token or `x-api-key: KEY` remotely.

See: [Remote access](https://docs.magnitude.dev/api/network-access)

## Configuration

### Settings file

| Key | Meaning |
| --- | --- |
| `appearance` | `system`, `light`, or `dark` |
| `autoDownloadUpdates` | Download updates while serving |
| `modelsDirectory` | Absolute path to the model folder |
| `network.enabled` | Accept connections from other devices |
| `network.bind` | One local IP address |
| `network.apiKey` | Key remote callers must send |
| --- | --- |
| `network.requireApiKey` | Require a key; defaults to `true` |
| `network.allowedHosts` | Extra accepted hostnames |
| `contextLimits.softCapRatio` | Context compaction threshold |
| `contextLimits.softCapMaxTokens` | Absolute context cap |
| `providers` | Additional OpenAI-compatible endpoints |
| `pinnedVersion` | Freeze a release |
<!-- {: .-headers} -->

Invalid values are ignored and logged; settings live in `~/.magnitude/config.json`.

See: [Configuration file](https://docs.magnitude.dev/reference/configuration-file)

### CLI flags

| Command | Purpose |
| --- | --- |
| `magnitude hardware --json` | Structured hardware facts |
| `magnitude models list --all` | Include hidden models |
| `magnitude models recommend --country US` | Filter by developer country |
| `magnitude models search --more CURSOR` | Next results page |
| --- | --- |
| `magnitude models pull --drafter auto` | Choose a drafter |
| `magnitude models pull --force` | Allow an oversized quant |
| `magnitude connections connect --install-skill` | Refresh an agent skill |
| `magnitude update install 0.3.16` | Switch to and pin a version |
<!-- {: .-headers} -->

Every `hardware` and `models` command also accepts `--json`.

See: [CLI reference](https://docs.magnitude.dev/reference)

### Pin a version

#### Installer

```sh
curl -fsSL https://magnitude.dev/install.sh | sh \
  -s -- --version 0.3.20
```
<!-- {: data-highlight="--version 0.3.20"} -->

#### CLI

```sh
magnitude update pin
```
<!-- {: data-highlight="update pin"} -->

`magnitude update unpin` resumes normal updates; pinned releases skip automatic downloads.

See: [CLI-only install](https://docs.magnitude.dev/installation/cli-only#pinning-a-specific-version)

## Also see

- [Strata](https://github.com/Niko1221/Strata) — local model server
- [Unsloth](https://docs.unsloth.ai/) — model fine-tuning
- [Codex cheatsheet](./codex)

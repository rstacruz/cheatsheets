---
title: Strata
subtitle: Local AI model runner
category: Apps
logo: { set: icon-park-outline, name: chip }
created_at: 2026-12-09
updated: 2026-12-09
last_verified_at: 2026-12-09
last_verified_with: "Strata 0.2.29."
tier: t1
fragments:
  - "strata launch"
  - "strata connect"
  - "strata update"
  - "--plan"
  - "--yes --no-tui"
  - "--context 128k"
  - "--vision off"
  - "--parallel 4"
  - "claude-code"
  - "codex --check"
  - "--stop-model"
  - "strata models"
  - "models list"
  - "--family qwen"
  - "--family unsloth"
  - "UD-Q4_K_XL"
  - "Gyro-S"
  - "127.0.0.1:8080"
  - "--data-dir"
  - "--version"
keywords:
  - Strata cheatsheet
  - strata launch
  - strata connect
  - local LLM runner
intro: |
  [Strata](https://github.com/Niko1221/Strata) runs large models on consumer hardware through a desktop app or terminal server. This reference covers launching, connecting coding tools, and updates.
links:
  - title: Strata documentation
    url: https://github.com/Niko1221/Strata/tree/main/docs
  - title: Terminal launch guide
    url: https://github.com/Niko1221/Strata/blob/main/docs/TERMINAL_LAUNCH.md
  - title: Install guide
    url: https://github.com/Niko1221/Strata/blob/main/docs/INSTALL.md
---

## Getting started

### Install the desktop app

- [Download the installer](https://github.com/Niko1221/Strata/releases/latest) for Windows, Linux, or macOS.
- Windows and Linux fetch the engine on first start; the Mac build ships its Metal engine.

See: [Install guide](https://github.com/Niko1221/Strata/blob/main/docs/INSTALL.md#the-app)

### Install the terminal

#### Linux / macOS

```bash
url=https://github.com/Niko1221/Strata/releases/latest/download
curl -fsSL --connect-timeout 15 --max-time 120 \
  "$url/install.sh" -o install.sh && sh install.sh
```

#### Windows PowerShell

```powershell
$url = 'https://github.com/Niko1221/Strata/releases/latest/download'
irm -TimeoutSec 120 "$url/install.ps1" | iex
```

Open a new terminal on Windows; elsewhere `~/.local/bin/strata` may need to be on PATH.

See: [Terminal install](https://github.com/Niko1221/Strata/blob/main/docs/INSTALL.md#the-terminal)

### Launch a model

```bash
strata launch
```
<!-- {: data-highlight="strata launch"} -->

The screens pick a model, context, and who can reach the server, then start serving and open the monitor.

See: [Terminal launch](https://github.com/Niko1221/Strata/blob/main/docs/TERMINAL_LAUNCH.md)

### Launch without screens

#### Preview

```bash
strata launch --family qwen --model q2_0 --plan
```
<!-- {: data-highlight="--plan"} -->

#### Start

```bash
strata launch --family qwen --model q2_0 \
  --yes --no-tui
```
<!-- {: data-highlight="--no-tui"} -->

The plan lists the model, context, and missing downloads; `--no-tui` prints the address and returns while the server keeps running.

See: [Terminal launch](https://github.com/Niko1221/Strata/blob/main/docs/TERMINAL_LAUNCH.md)

### Check and stop a launch

#### Check

```bash
strata launch --status
```
<!-- {: data-highlight="--status"} -->

#### Stop

```bash
strata launch --stop
```
<!-- {: data-highlight="--stop"} -->

Stopping unloads the model and frees graphics memory.

See: [Terminal launch](https://github.com/Niko1221/Strata/blob/main/docs/TERMINAL_LAUNCH.md)

### Watch the monitor

| Key      | View                                    |
| -------- | --------------------------------------- |
| `1`      | Overview                                |
| `2`–`6`  | Serving, requests, engine, hardware, logs |
| `7`      | Connect setup                           |
| --- | --- |
| `k`      | Reveal the API key                      |
| `c`      | Copy a connection setup                 |
| `w`      | Write it to a config file               |
| `h`      | Check it against the server             |
| `q`      | Detach or stop serving                  |

<!-- {: .-shortcuts} -->

Press `1`–`7` or use the arrow keys; `h` sends one prompt and one tool call the way the app does.

See: [Monitor keys](https://github.com/Niko1221/Strata/blob/main/docs/TERMINAL_LAUNCH.md#after-the-start-the-monitor)

## Connect coding tools
<!-- {: .-three-column} -->

### List adapters

```bash
strata connect
```
<!-- {: data-highlight="strata connect"} -->

The list includes OpenCode, Codex CLI, Claude Code, Cline, omp, pi, Hermes, OpenClaw, and the built-in DeepSeek Harness.

See: [Connection guide](https://github.com/Niko1221/Strata/blob/main/docs/TERMINAL_LAUNCH.md#connect-your-apps-strata-connect)

### Connect Claude Code

```bash
strata connect claude-code --write
```
<!-- {: data-highlight="claude-code"} -->

`--write` backs up the existing settings file. The setup sets `ANTHROPIC_BASE_URL` to the server root, without `/v1`.

See: [Connection guide](https://github.com/Niko1221/Strata/blob/main/docs/TERMINAL_LAUNCH.md#connect-your-apps-strata-connect)

### Connect Codex CLI

```bash
strata connect codex --write --show-key
```
<!-- {: data-highlight="codex"} -->

The command writes `~/.codex/config.toml` for the running server; export the real `STRATA_API_KEY` it prints, because the file only names the variable. Codex may print a harmless model metadata warning.

See: [Connection guide](https://github.com/Niko1221/Strata/blob/main/docs/TERMINAL_LAUNCH.md#connect-your-apps-strata-connect)

### Check a connection

```bash
strata connect codex --check --output json
```
<!-- {: data-highlight="--output json"} -->

The check sends one prompt and one tool call; exit code 0 means both passed. `--show-key` prints the real key.

See: [Connection guide](https://github.com/Niko1221/Strata/blob/main/docs/TERMINAL_LAUNCH.md#connect-your-apps-strata-connect)

## Update and models

### Check for updates

```bash
strata update --check
```
<!-- {: data-highlight="--check"} -->

The monitor also shows a quiet line when a newer engine is available.

See: [Updating](https://github.com/Niko1221/Strata/blob/main/docs/INSTALL.md#updating)

### Install updates

#### Interactive

```bash
strata update
```
<!-- {: data-highlight="strata update"} -->

#### In scripts

```bash
strata update --yes --stop-model --start-again
```
<!-- {: data-highlight="--stop-model"} -->

Strata asks before stopping a loaded model; `--yes` alone never stops it, so add `--stop-model` to allow it.

See: [Updating](https://github.com/Niko1221/Strata/blob/main/docs/INSTALL.md#updating)

### Check the version and roll back

#### Version

```bash
strata --version
```
<!-- {: data-highlight="strata --version"} -->

#### Roll back

```bash
strata components rollback
```
<!-- {: data-highlight="strata components rollback"} -->

App, Control, and engine versions are separate; `strata components rollback` returns to the previous engine version the last update kept.

See: [Updating](https://github.com/Niko1221/Strata/blob/main/docs/INSTALL.md#updating)

### Choose a model pack

| Flag              | Provider and example                       |
| ----------------- | ------------------------------------------ |
| `--family qwen`   | ISTA-DASLab, model q2_0                    |
| `--family unsloth`| Unsloth, model UD-Q4_K_XL                  |
| `--family gyro`   | agentionai, model Gyro-S                   |
| `--family qwen36` | Unsloth Qwen3.6, model UD-Q4_K_XL          |

The recommended provider order is ISTA-DASLab, then Unsloth, then Gyro. Memory needs depend on the pack, context, and picture reader; unified memory counts once. Read the launch plan before downloading a pack.

See: [Model guide](https://github.com/Niko1221/Strata/blob/main/docs/MODELS.md#quick-start)

### Use local model files

#### List

```bash
strata models list
```
<!-- {: data-highlight="strata models list"} -->

#### Import

```bash
strata models import /path/to/models --plan
```
<!-- {: data-highlight="strata models import"} -->

Import reports what already exists and copies nothing. `strata models explain NAME` shows where launch looks for a model.

See: [Local models](https://github.com/Niko1221/Strata/blob/main/docs/TERMINAL_LAUNCH.md#models-you-already-have)

## Hardware

### Supported GPUs

| Hardware                 | Guide                                                                                        |
| ------------------------ | -------------------------------------------------------------------------------------------- |
| **NVIDIA RTX 20–50**     | [Install](https://github.com/Niko1221/Strata/blob/main/docs/INSTALL.md#what-you-need)         |
| **AMD Radeon / AI PRO**  | [AMD / HIP](https://github.com/Niko1221/Strata/blob/main/docs/AMD_HIP.md)                     |
| **Intel Arc (Linux)**    | [Intel Arc](https://github.com/Niko1221/Strata/blob/main/docs/INTEL_ARC.md)                   |
| **Apple Silicon**        | [Mac](https://github.com/Niko1221/Strata/blob/main/docs/MAC.md)                               |
| **Strix Halo** | [Strix Halo](https://github.com/Niko1221/Strata/blob/main/docs/STRIX_HALO.md) |
| **DGX Spark** | [DGX Spark](https://github.com/Niko1221/Strata/blob/main/docs/DGX_SPARK_LINUX.md) |

The engine is downloaded on first launch; Intel Arc model preparation has extra requirements.

See: [Hardware guides](https://github.com/Niko1221/Strata/tree/main/docs#hardware)

### Check installed components

```bash
strata doctor --components --output json
```
<!-- {: data-highlight="--components"} -->

Reports required engine, tokenizer, and model files without starting an engine.

See: [Terminal commands](https://github.com/Niko1221/Strata/blob/main/docs/TERMINAL.md)

## Also see

- [OpenAI Codex cheatsheet](./codex)
- [Magnitude](https://github.com/magnitudedev/magnitude) — local inference engine
- [Unsloth](https://github.com/unslothai/unsloth) — model quantizations

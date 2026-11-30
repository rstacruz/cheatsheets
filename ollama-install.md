---
title: How to install Ollama
link_title: Install Ollama
subtitle: Install the CLI and server
logo: { set: icon-park-outline, name: download }
category: Agents
layout: snippet
parent: /ollama
description: "Run `curl -fsSL https://ollama.com/install.sh | sh` to install the CLI and server; rerun it to upgrade the install."
last_verified_with: "Ollama 0.40.16."
created_at: 2026-11-30
updated: 2026-11-30
tier: t3
links:
  - title: Quickstart
    url: https://docs.ollama.com/quickstart.md
  - title: Linux install
    url: https://docs.ollama.com/linux.md
  - title: Windows install
    url: https://docs.ollama.com/windows.md
  - title: Ollama cheatsheet
    url: ./ollama
---

## Installing Ollama
<!-- {: .-snippets} -->

### macOS and Linux
<!-- {: .-snippet} -->

```bash
curl -fsSL https://ollama.com/install.sh | sh
```
<!-- {: data-highlight="install.sh"} -->

**Installs the CLI and server.** Re-running the script also upgrades an existing install. See [Linux install](https://docs.ollama.com/linux.md#install).

### Windows installer
<!-- {: .-snippet} -->

```powershell
.\OllamaSetup.exe /DIR="D:\ollama"
```
<!-- {: data-highlight="OllamaSetup.exe"} -->

**Installs without admin rights.** Download `OllamaSetup.exe` first; `/DIR` picks the install folder. See [Windows install](https://docs.ollama.com/windows.md#changing-install-location).

### Check the install
<!-- {: .-snippet} -->

```bash
ollama --version
```
<!-- {: data-highlight="--version"} -->

**Prints the CLI version.** Running `ollama` with no arguments starts interactive setup. See [Quickstart](https://docs.ollama.com/quickstart.md#get-started).

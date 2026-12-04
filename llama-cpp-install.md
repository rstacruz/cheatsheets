---
title: How to install llama.cpp
link_title: Install llama.cpp
subtitle: CLI, server, and source builds
logo: { set: icon-park-outline, name: download }
category: Agents
layout: snippet
parent: /llama-cpp
description: 'Run `curl -LsSf https://llama.app/install.sh | sh` to install the `llama` CLI on macOS or Linux; Windows uses PowerShell.'
last_verified_with: "llama.cpp 1.1.0-dev (b12970)."
created_at: 2026-12-05
updated: 2026-12-05
links:
  - title: llama.app
    url: https://llama.app/
  - title: Build from source
    url: https://github.com/ggml-org/llama.cpp/blob/master/docs/build.md
  - title: llama.cpp cheatsheet
    url: ./llama-cpp
---

## Installing
<!-- {: .-snippets} -->

### macOS and Linux
<!-- {: .-snippet} -->

```bash
curl -LsSf https://llama.app/install.sh | sh
```

**Installs the `llama` CLI.** The installer copies the binary into `~/.local/bin`. See [llama.app](https://llama.app/).

### Windows
<!-- {: .-snippet} -->

```powershell
irm https://llama.app/install.ps1 | iex
```

**Uses PowerShell.** The script downloads a build matching your hardware. See [llama.app](https://llama.app/).

### From source
<!-- {: .-snippet} -->

```bash
cmake -B build -DGGML_CUDA=on
cmake --build build --config Release
```

**Builds with a GPU backend.** Drop `-DGGML_CUDA=on` for a CPU-only build. See [Build llama.cpp](https://github.com/ggml-org/llama.cpp/blob/master/docs/build.md).

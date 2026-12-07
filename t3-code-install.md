---
title: How to install T3 Code
link_title: Install T3 Code
subtitle: T3 Code CLI setup
category: Agent IDEs
layout: snippet
parent: /t3-code
description: "Install the `t3` CLI with `curl -fsSL https://t3.codes/install.sh | sh`, or try `npx t3@latest` once without installing."
created_at: 2026-12-06
updated: 2026-12-06
last_verified_with: "T3 Code CLI 0.1.13."
last_verified_at: 2026-12-06
keywords: [T3 Code install, t3 CLI, npx t3]
links:
  - title: Install T3 Code
    url: https://t3.codes/docs/install
  - title: T3 Code cheatsheet
    url: /t3-code
---

## Install
<!-- {: .-snippets} -->

### Install the CLI
<!-- {: .-snippet} -->

```sh
curl -fsSL https://t3.codes/install.sh | sh
```

**Installs to `~/.local/bin`.** The `t3` command starts the server; add that directory to `PATH` if the shell cannot find it. See [Install T3 Code](https://t3.codes/docs/install).

### Try without installing
<!-- {: .-snippet} -->

```sh
npx t3@latest
```

**Runs the latest stable release.** This needs Node.js and always downloads the current version. See [Install T3 Code](https://t3.codes/docs/install#command-line).

### Install on Windows
<!-- {: .-snippet} -->

```powershell
irm https://t3.codes/install.ps1 | iex
```

**Uses PowerShell.** The script installs the `t3` CLI. Run `t3 up` or `t3 service install` for the background service. See [Install T3 Code](https://t3.codes/docs/install#command-line).

### Install the desktop app
<!-- {: .-snippet} -->

```sh
# macOS
brew install --cask t3-code
```

```sh
# Windows
winget install T3Tools.T3Code
```

**Adds a desktop client.** The app bundles `t3` and sets it up on first launch. See [Install T3 Code](https://t3.codes/docs/install#desktop-app).

### Try a nightly build
<!-- {: .-snippet} -->

```sh
curl -fsSL https://t3.codes/install.sh \
  | T3CODE_CHANNEL=nightly sh
```
<!-- {: data-highlight="T3CODE_CHANNEL=nightly"} -->

**Installs the nightly channel.** Set `T3CODE_VERSION=<ver>` to pin one version. See [Install T3 Code](https://t3.codes/docs/install#command-line).

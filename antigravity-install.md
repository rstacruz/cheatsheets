---
title: How to install Antigravity
link_title: Antigravity install
subtitle: Install the App and CLI
logo: { src: /assets/logos/antigravity.svg }
category: Agent IDEs
layout: snippet
parent: /antigravity
description: 'Run `curl -fsSL https://antigravity.google/cli/install.sh | bash`, then check `agy --version`; the App and IDE download separately.'
last_verified_with: "Antigravity App 2.43.1, CLI 1.6.4."
created_at: 2026-12-05
updated: 2026-12-28
last_verified_at: 2026-12-28
fragments:
  - "agy --version"
  - "curl -fsSL"
  - "install.sh"
  - "irm"
  - "agy update"
  - "~/.local/bin"
  - "Antigravity.dmg"
  - "tar -xzf"
  - "pip install"
  - "Python 3.10"
  - "iex"
  - ".exe"
links:
  - title: Antigravity cheatsheet
    url: /antigravity
  - title: Get started
    url: https://antigravity.google/docs/getting-started/
---

## Install
<!-- {: .-snippets} -->

### With the installer
<!-- {: .-snippet} -->

```bash
url=https://antigravity.google/cli/install.sh
curl -fsSL "$url" | bash
# installs ~/.local/bin/agy
```
<!-- {: data-highlight="curl -fsSL"} -->

**Installs the official CLI.** It runs on macOS, Linux, ChromeOS, and Googlebook. See [Get started](https://antigravity.google/docs/getting-started/).

### Check the version
<!-- {: .-snippet} -->

```bash
agy --version
```
<!-- {: data-highlight="agy --version"} -->

**Prints the installed version.** Use `agy update` to upgrade. See [CLI commands](https://antigravity.google/docs/cli/reference/).

### On Windows
<!-- {: .-snippet} -->

```powershell
irm https://antigravity.google/cli/install.ps1 `
  | iex
# -> C:\Users\<username>\AppData\Local\agy\bin
```
<!-- {: data-highlight="irm"} -->

**Uses the PowerShell installer.** It installs the CLI for the current user; a CMD installer (`install.cmd`) is also available. See [Get started](https://antigravity.google/docs/getting-started/).

### Desktop app
<!-- {: .-snippet} -->

```bash
tar -xzf Antigravity.tar.gz
```
<!-- {: data-highlight="tar -xzf"} -->

**Extracts the Linux App build.** On macOS drag the DMG into Applications; on Windows run the `.exe`. See [Downloads](https://antigravity.google/download/).

### Python SDK
<!-- {: .-snippet} -->

```bash
pip install google-antigravity
```
<!-- {: data-highlight="pip install"} -->

**Installs the Python SDK.** Python 3.10 or newer is required. See [SDK overview](https://antigravity.google/docs/sdk/overview/).

---
title: How to install Gemini CLI
link_title: Gemini CLI install
subtitle: Install the CLI anywhere
logo: { src: /assets/logos/gemini.svg }
category: Agents
layout: snippet
parent: /gemini-cli
description: 'Install with `npm install -g @google/gemini-cli`, run once with `npx @google/gemini-cli`, or use Homebrew; Node 20+ is required.'
last_verified_with: "Gemini CLI 0.72.0."
created_at: 2026-12-02
updated: 2026-12-02
last_verified_at: 2026-12-02
fragments:
  - "npm install -g"
  - "npx @google"
  - "brew install"
  - "gemini --version"
  - "0.72.0"
  - "@preview"
  - "@nightly"
  - "Node 20+"
  - "$env:GEMINI"
  - "PowerShell"
  - "Homebrew"
  - "MacPorts"
  - "sudo port"
  - "gemini update"
  - "no install"
links:
  - title: Gemini CLI cheatsheet
    url: /gemini-cli
  - title: Installation
    url: https://geminicli.com/docs/get-started/installation/
---

## Install
<!-- {: .-snippets} -->

### With npm
<!-- {: .-snippet} -->

```bash
npm install -g @google/gemini-cli
```
<!-- {: data-highlight="npm install -g"} -->

**Installs the stable CLI.** Node.js 20 or newer is required. See [installation](https://geminicli.com/docs/get-started/installation/).

### Without installing
<!-- {: .-snippet} -->

```bash
npx @google/gemini-cli
```
<!-- {: data-highlight="npx @google/gemini-cli"} -->

**Runs once from the registry.** Add `@preview` or `@nightly` to try newer release channels. See [releases](https://geminicli.com/docs/get-started/installation/#releases).

### Homebrew and MacPorts
<!-- {: .-snippet} -->

#### Homebrew

```bash
brew install gemini-cli
```

#### MacPorts

```bash
sudo port install gemini-cli
```

**Uses a system package manager.** Both commands work on macOS and Linux. See [installation](https://geminicli.com/docs/get-started/installation/).

### On Windows
<!-- {: .-snippet} -->

#### Install

```powershell
npm install -g @google/gemini-cli
```

#### Set a key

```powershell
$env:GEMINI_API_KEY="..."
```

**Uses PowerShell on Windows 11.** Set `GEMINI_API_KEY` with `$env:` rather than `export`. See [authentication](https://geminicli.com/docs/get-started/authentication/).

### Check the version
<!-- {: .-snippet} -->

```bash
gemini --version
```
<!-- {: data-highlight="gemini --version"} -->

#### Output

```text
0.72.0
```

**Prints the installed version.** Run `gemini update` to move to the latest stable release. See [installation](https://geminicli.com/docs/get-started/installation/).

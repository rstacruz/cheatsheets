---
title: How to install the Magnitude CLI
link_title: Install the Magnitude CLI
subtitle: Headless local inference
category: Apps
layout: snippet
parent: /magnitude
description: 'Install the CLI with `curl -fsSL https://magnitude.dev/install.sh | sh`, then serve models with `magnitude serve`.'
logo: { set: icon-park-outline, name: download }
last_verified_with: "Magnitude CLI 0.3.60."
created_at: 2026-12-09
updated: 2027-01-03
last_verified_at: 2027-01-03
links:
  - title: CLI-only installation
    url: https://docs.magnitude.dev/installation/cli-only
  - title: CLI reference
    url: https://docs.magnitude.dev/reference
---

## Install
<!-- {: .-snippets} -->

### macOS and Linux
<!-- {: .-snippet} -->

```bash
curl -fsSL https://magnitude.dev/install.sh | sh
```
<!-- {: data-highlight="curl -fsSL https://magnitude.dev/install.sh"} -->

**Installs the CLI only.** No desktop app or administrator rights are needed. See [CLI-only installation](https://docs.magnitude.dev/installation/cli-only).

### Windows
<!-- {: .-snippet} -->

```powershell
irm https://magnitude.dev/install.ps1 | iex
```
<!-- {: data-highlight="irm https://magnitude.dev/install.ps1"} -->

**Uses the PowerShell installer.** It installs into your user profile without elevated privileges. See [CLI-only installation](https://docs.magnitude.dev/installation/cli-only).

### Start serving
<!-- {: .-snippet} -->

```sh
magnitude serve
```
<!-- {: data-highlight="magnitude serve"} -->

**Serves models locally.** Open a new shell first; `serve` runs until Ctrl+C. See [CLI reference](https://docs.magnitude.dev/reference).

### Pin a release
<!-- {: .-snippet} -->

```sh
curl -fsSL https://magnitude.dev/install.sh \
  | sh -s -- --version 0.3.60
```
<!-- {: data-highlight="--version 0.3.60"} -->

**Installs one release.** Rerun without `--version` to follow the latest release again. See [CLI-only installation](https://docs.magnitude.dev/installation/cli-only#pinning-a-specific-version).

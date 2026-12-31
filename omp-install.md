---
title: How to install the omp coding agent
link_title: Install omp
subtitle: macOS, Windows and version check
logo: { src: /assets/logos/oh-my-pi-v2.svg }
category: Agents
layout: snippet
parent: /oh-my-pi
description: 'Run `curl -fsSL https://omp.sh/install | sh` on macOS or Linux, or `irm https://omp.sh/install.ps1 | iex` in Windows PowerShell.'
created_at: 2026-12-07
updated: 2027-01-01
last_verified_at: 2027-01-01
last_verified_with: "omp 19.8.14."
links:
  - title: Install & update
    url: https://omp.sh/docs/install
  - title: omp documentation
    url: https://omp.sh/docs
---

## Install
<!-- {: .-snippets} -->

### Install on macOS or Linux
<!-- {: .-snippet} -->

```bash
curl -fsSL https://omp.sh/install | sh
```

**Installs the CLI.** Homebrew, Bun, Nix and mise options are in the install docs. See [Install & update](https://omp.sh/docs/install).

### Install on Windows
<!-- {: .-snippet} -->

```powershell
irm https://omp.sh/install.ps1 | iex
```

**Runs the PowerShell installer.** Open a new terminal if `omp` is not on `PATH`. See [Install & update](https://omp.sh/docs/install).

### Verify the version
<!-- {: .-snippet} -->

```bash
omp --version
```

#### Output

```text
omp/19.8.14
```

**Prints the installed version.** The first launch opens the setup wizard. See [Quickstart](https://omp.sh/docs/quickstart).

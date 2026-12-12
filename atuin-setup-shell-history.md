---
title: How to set up Atuin shell history search
link_title: Atuin setup
subtitle: Install and hook your shell
layout: snippet
parent: /atuin
category: Shell
created_at: 2026-12-12
updated: 2026-12-12
last_verified_with: "Atuin 18.28.0."
description: 'Run `curl --proto ''=https'' --tlsv1.2 -LsSf https://setup.atuin.sh | sh`, then restart your shell and press Ctrl-R to search.'
links:
  - title: Installation guide
    url: https://docs.atuin.sh/latest/guide/installation/
  - title: Getting started
    url: https://docs.atuin.sh/latest/guide/getting-started/
---

## Setting up Atuin
<!-- {: .-snippets} -->

### Install the binary
<!-- {: .-snippet} -->

```bash
curl --proto '=https' --tlsv1.2 \
  -LsSf https://setup.atuin.sh | sh
```

**Installs and runs setup.** The script runs `atuin setup`, which adds the shell hook, imports existing history, and offers sync. See [Installation](https://docs.atuin.sh/latest/guide/installation/).

### Hook the shell yourself
<!-- {: .-snippet} -->

```bash
eval "$(atuin init zsh)"
```
<!-- {: data-highlight="atuin init"} -->

**Records every command.** Add the `atuin init` line for your shell (zsh, bash, fish, nu) near the top of its rc file when you installed with a package manager. See [Shell integration](https://docs.atuin.sh/latest/guide/shell-integration/).

### Import old history
<!-- {: .-snippet} -->

```bash
atuin import auto
```
<!-- {: data-highlight="import auto"} -->

**Imports old commands.** Setup already imported your history file; run it again if you skipped it, then restart the shell and press `Ctrl-R`. See [Importing history](https://docs.atuin.sh/latest/guide/import/).

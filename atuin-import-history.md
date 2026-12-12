---
title: How to import existing history into Atuin
link_title: Import history to Atuin
subtitle: Bring in your old commands
layout: snippet
parent: /atuin
category: Shell
created_at: 2026-12-12
updated: 2026-12-12
last_verified_with: "Atuin 18.28.0."
description: 'Run `atuin import auto` to import your current shell history file, or name the shell: `atuin import zsh`, `bash`, `fish`.'
links:
  - title: Import existing history
    url: https://docs.atuin.sh/latest/guide/import/
---

## Importing history
<!-- {: .-snippets} -->

### Import the current shell
<!-- {: .-snippet} -->

```bash
atuin import auto
```
<!-- {: data-highlight="import auto"} -->

#### Output

```text
Importing history...
Detected Bash
Importing history from bash
Import complete!
```

**Detects your shell.** `auto` reads the history file of the shell Atuin was set up for; the file itself stays untouched. See [Importing history](https://docs.atuin.sh/latest/guide/import/).

### Import a named shell
<!-- {: .-snippet} -->

```bash
atuin import zsh
atuin import fish
```

**Reads that shell's file.** Use a named import for a non-default history location; set `HISTFILE` to point `atuin import zsh` at an alternate file. See [Import reference](https://docs.atuin.sh/latest/reference/import/).

### Verify the import
<!-- {: .-snippet} -->

```bash
atuin history list --cmd-only
```
<!-- {: data-highlight="history list"} -->

**Lists what landed.** Imported commands appear alongside newly recorded ones; search them with `Ctrl-R` or `atuin search <query>`. See [history list](https://docs.atuin.sh/latest/reference/list/).

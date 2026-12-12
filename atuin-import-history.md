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

### Import this shell's history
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

**Detects your shell.** `auto` detects the current shell from `$SHELL` and reads its history file, which stays untouched. See [Importing history](https://docs.atuin.sh/latest/guide/import/).

### Import another shell's history
<!-- {: .-snippet} -->

```bash
atuin import zsh
atuin import fish
```

**Reads that shell's file.** Use a named import when `auto` guesses wrong; the bash and zsh importers read `HISTFILE` for a non-default path. See [Import reference](https://docs.atuin.sh/latest/reference/import/).

### Verify the import
<!-- {: .-snippet} -->

```bash
atuin history list --cmd-only
```
<!-- {: data-highlight="history list"} -->

**Lists what landed.** Imported commands appear alongside newly recorded ones; search them with `Ctrl-R` or `atuin search <query>`. See [history list](https://docs.atuin.sh/latest/reference/list/).

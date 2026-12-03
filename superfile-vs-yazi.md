---
title: superfile vs Yazi differences
link_title: superfile vs Yazi
subtitle: Two terminal file managers
logo: { src: /assets/logos/superfile.svg }
category: Terminal
layout: snippet
parent: /superfile
description: "superfile keeps file changes on Ctrl chords and splits config across two TOML files; Yazi uses Vim keys and TOML files plus Lua."
last_verified_with: "superfile 1.6.1, Yazi 26.9.1."
created_at: 2026-12-04
updated: 2026-12-04
links:
  - title: superfile documentation
    url: https://superfile.dev/
  - title: Yazi documentation
    url: https://yazi-rs.github.io/docs/quick-start/
  - title: Superfile cheatsheet
    url: /superfile
---

## Comparing the two
<!-- {: .-snippets} -->

### Install and start
<!-- {: .-snippet} -->

#### superfile

```bash
brew install superfile
spf
```

#### Yazi

```bash
brew install yazi
yazi
```

**Both ship as single binaries.** superfile's package is `superfile` and its command is `spf`; Yazi's command matches its package. See [superfile installation](https://superfile.dev/getting-started/installation/) and [Yazi quick start](https://yazi-rs.github.io/docs/quick-start/).

### File operations
<!-- {: .-snippet} -->

#### superfile

```text
ctrl+c   # copy
ctrl+x   # cut
ctrl+v   # paste
```

#### Yazi

```text
y   # yank
x   # cut
p   # paste
```

**Defaults follow different models.** superfile keeps file-changing keys on Ctrl chords; Yazi ships Vim keys. Both are remappable. See [superfile hotkeys](https://superfile.dev/list/hotkey-list/) and [Yazi keymap](https://yazi-rs.github.io/docs/configuration/keymap).

### Configuration
<!-- {: .-snippet} -->

#### ~/.config/superfile/config.toml

```toml
theme = "gruvbox"
```

#### ~/.config/yazi/theme.toml

```toml
[flavor]
dark = "catppuccin-mocha"
```

**Both use TOML differently.** superfile has `config.toml` and `hotkeys.toml`; Yazi splits into `yazi.toml`, `keymap.toml`, `theme.toml`, and `init.lua`. See [superfile config](https://superfile.dev/configure/superfile-config/) and [Yazi configuration](https://yazi-rs.github.io/docs/configuration/overview).

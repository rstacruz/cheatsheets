---
title: How to change the superfile theme
link_title: Change the superfile theme
subtitle: Pick colors for the interface
logo: { src: /assets/logos/superfile.svg }
category: Terminal
layout: snippet
parent: /superfile
description: "Set `theme = \"gruvbox\"` in `config.toml`, or add `<name>.toml` under `~/.config/superfile/theme` and select it by name."
last_verified_with: "superfile 1.6.1."
created_at: 2026-12-04
updated: 2026-12-04
links:
  - title: Custom theme
    url: https://superfile.dev/configure/custom-theme/
  - title: Theme list
    url: https://superfile.dev/list/theme-list/
---

## Changing the theme
<!-- {: .-snippets} -->

### Choose a built-in theme
<!-- {: .-snippet} -->

#### ~/.config/superfile/config.toml

```toml
theme = "gruvbox"
```
<!-- {: data-highlight="theme"} -->

**Sets the color scheme.** `gruvbox` ships with superfile; `ls ~/.config/superfile/theme` lists the other names. See [Custom theme](https://superfile.dev/configure/custom-theme/).

### Add a custom theme
<!-- {: .-snippet} -->

#### ~/.config/superfile/theme/mine.toml

```toml
full_screen_fg = "#a6adc8"
full_screen_bg = "#1e1e2e"
cursor = "#f5e0dc"
```
<!-- {: data-highlight="full_screen_fg; full_screen_bg; cursor"} -->

**Names the theme file.** Set `theme = "mine"` in `config.toml`; built-in files are overwritten on update, so keep custom themes separate. See [Custom theme](https://superfile.dev/configure/custom-theme/).

### List installed themes
<!-- {: .-snippet} -->

```bash
ls ~/.config/superfile/theme
```
<!-- {: data-highlight="~/.config/superfile/theme"} -->

**Shows every available theme.** Each `.toml` file name is a value for `theme` in `config.toml`. See [Theme list](https://superfile.dev/list/theme-list/).

---
title: How to fix eza icons not showing
link_title: Fix eza icons
subtitle: Icons missing or broken
description: 'Force icons with `eza --icons=always` when output is piped; automatic mode hides them off-terminal, and the terminal still needs a Nerd Font.'
layout: snippet
parent: /eza
category: Linux
logo: { set: icon-park-outline, name: folder }
created_at: 2026-12-12
updated: 2026-12-12
last_verified_with: "eza 0.23.5."
links:
  - title: eza manual
    url: https://github.com/eza-community/eza/blob/main/man/eza.1.md#display-options
  - title: eza cheatsheet
    url: /eza
---

## Icons not showing
<!-- {: .-snippets} -->

### Force icons always

<!-- {: .-snippet} -->

```bash
eza -l --icons=always
eza -l --color=always
```

**Overrides automatic mode.** `auto` drops icons and colour when output is piped (previews, scripts, files), which looks like a bug. `always` forces them back. See [manual](https://github.com/eza-community/eza/blob/main/man/eza.1.md#display-options).

### Check for a Nerd Font

<!-- {: .-snippet} -->

```bash
fc-list | grep -i nerd
```

**Needs a Nerd Font.** eza's glyphs are Nerd Font codepoints; without one installed and selected in the terminal, icons render as boxes or `?`. See [eza homepage](https://eza.rocks/#features).

### Tune the spacing

<!-- {: .-snippet} -->

```bash
EZA_ICON_SPACING=2 eza --icons
```

**Adjusts icon gaps.** Terminals draw icon glyphs at varying widths, so one space can crowd the name and two can drift. `EZA_ICON_SPACING` sets the gap. See [manual](https://github.com/eza-community/eza/blob/main/man/eza.1.md#environment-variables).

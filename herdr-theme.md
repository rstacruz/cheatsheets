---
title: How to add a theme to the Herdr app
link_title: Add a Herdr theme
subtitle: Terminal colors for Herdr
description: "Add `themes/catppuccin-mocha.json` under `~/.config/herdr-app` and pick it in Settings to theme Herdr."
layout: snippet
parent: /herdr-app
category: Agent IDEs
logo: { src: /assets/logos/herdr.svg, mono: true }
created_at: 2026-12-04
updated: 2026-12-04
last_verified_at: 2026-12-04
last_verified_with: "Herdr app 0.1.18."
links:
  - title: The look
    url: https://github.com/herdrdev/herdr-app/blob/master/defaults/AGENTS.md#the-look-on-the-layout-cascading
---

## Theme files
<!-- {: .-snippets} -->

### Write a theme
<!-- {: .-snippet} -->

```json
{
  "background": "#1e1e2e",
  "foreground": "#cdd6f4",
  "selection": "#353749",
  "ansi": [
    "#45475a", "#f38ba8", "#a6e3a1", "#f9e2af",
    "#89b4fa", "#f5c2e7", "#94e2d5", "#a6adc8",
    "#585b70", "#f37799", "#89d88b", "#ebd391",
    "#74a8fc", "#f2aede", "#6bd7ca", "#bac2de"
  ]
}
```
<!-- {: data-highlight="ansi" } -->

**Fills the 16 ANSI colors.** Save it as `~/.config/herdr-app/themes/catppuccin-mocha.json`; panel colors derive from these; add a `colors` object to override names such as `canvas` or `accent`. See [the look](https://github.com/herdrdev/herdr-app/blob/master/defaults/AGENTS.md#the-look-on-the-layout-cascading).

### Pick it
<!-- {: .-snippet} -->

```bash
herdr-app do app.theme --name catppuccin-mocha
```
<!-- {: data-highlight="app.theme" } -->

**Switches the shown layout's theme.** New theme files appear in Settings automatically; the picker overrides the layout and settings. See [commands](https://github.com/herdrdev/herdr-app/blob/master/docs/commands.md).

### Set a default
<!-- {: .-snippet} -->

```json
{
  "theme": {
    "light": "paper", "dark": "graphite"
  },
  "appearance": "dark"
}
```
<!-- {: data-highlight="theme" } -->

**Uses a theme per appearance.** `settings.json`'s `theme` applies where a layout sets none; `appearance` pins light or dark. See [settings guide](https://github.com/herdrdev/herdr-app/blob/master/defaults/AGENTS.md#the-person-settingsjson).

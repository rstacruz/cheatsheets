---
title: How to change Herdr app keyboard shortcuts
link_title: Change Herdr keys
subtitle: Rebind any Herdr action
description: "Edit `~/.config/herdr-app/keys.json` and bind `\"ctrl-alt-t\": \"tab.new\"`; Herdr applies the file live."
layout: snippet
parent: /herdr-app
category: Agent IDEs
logo: { src: /assets/logos/herdr.svg, mono: true }
created_at: 2026-12-04
updated: 2026-12-04
last_verified_at: 2026-12-04
last_verified_with: "Herdr app 0.1.18."
links:
  - title: Keys guide
    url: https://github.com/herdrdev/herdr-app/blob/master/defaults/AGENTS.md#keys-keysjson
---

## Rebinding
<!-- {: .-snippets} -->

### Add a binding
<!-- {: .-snippet} -->

```json
{
  "global": {
    "ctrl-alt-t": "tab.new"
  }
}
```
<!-- {: data-highlight="ctrl-alt-t" } -->

**Binds the action everywhere.** Add it to `~/.config/herdr-app/keys.json`; sections are `global`, `layout:<name>`, `terminal`, and `mod:<name>`, and the more specific one wins. See [keys guide](https://github.com/herdrdev/herdr-app/blob/master/defaults/AGENTS.md#keys-keysjson).

### Pass arguments
<!-- {: .-snippet} -->

```json
{
  "global": {
    "ctrl-alt-r": {
      "command": "pane.split",
      "args": { "direction": "right" }
    },
    "ctrl-alt-3": "space.select:3"
  }
}
```
<!-- {: data-highlight="direction" } -->

**Uses typed arguments.** The object form passes `command` and named `args`; a string action fills its first argument after `:`, as `space.select:3` does. See [keys guide](https://github.com/herdrdev/herdr-app/blob/master/defaults/AGENTS.md#keys-keysjson).

### Pass a key through
<!-- {: .-snippet} -->

```json
{
  "terminal": {
    "ctrl-shift-c": "terminal.copy",
    "ctrl-alt-c": "terminal"
  }
}
```
<!-- {: data-highlight="ctrl-alt-c" } -->

**Passes the chord through.** The special action `terminal` passes the key through Herdr instead of running a command. See [keys guide](https://github.com/herdrdev/herdr-app/blob/master/defaults/AGENTS.md#keys-keysjson).

---
title: How to change Omarchy hotkeys
link_title: Change Omarchy hotkeys
subtitle: Rebind keys in bindings.lua
description: 'Edit `~/.config/hypr/bindings.lua` and add an `hl.bind(...)` line; pick the plane by job and use `Alt` only for variants.'
layout: snippet
parent: /omarchy
category: Linux
logo: { src: /assets/logos/omarchy.svg }
created_at: 2026-12-13
updated: 2026-12-13
last_verified_with: "Omarchy 4.6.1."
links:
  - title: Hotkeys manual
    url: https://omarchy.org/manual/hotkeys/#how-hotkeys-are-laid-out
  - title: Omarchy cheatsheet
    url: /omarchy
---

## Change hotkeys
<!-- {: .-snippets} -->

### Rebind screenshots to Super + Shift + S
<!-- {: .-snippet} -->

```lua
hl.bind(
  "SUPER + SHIFT + S",
  hl.dsp.exec_cmd("omarchy-capture-screenshot")
)
```

**Moves the screenshot key.** Add the line to `~/.config/hypr/bindings.lua` to put screenshots on `Super + Shift + S`; `Print` keeps working unless you remove it. See [Hotkeys](https://omarchy.org/manual/hotkeys/#how-hotkeys-are-laid-out).

### Add a binding on the right plane
<!-- {: .-snippet} -->

```lua
hl.bind(
  "SUPER + SHIFT + ALT + B",
  hl.dsp.exec_cmd(
    "omarchy-launch-browser --private"
  )
)
```

**Picks the plane by job.** Apps go on `Super + Shift`, panels on `Super + Ctrl`; add `Alt` only for a variant, and never move an existing hotkey to make room. See [Hotkeys](https://omarchy.org/manual/hotkeys/#how-hotkeys-are-laid-out).

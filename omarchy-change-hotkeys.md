---
title: How to change Omarchy hotkeys
link_title: Change Omarchy hotkeys
subtitle: Rebind keys in bindings.lua
description: 'Edit `~/.config/hypr/bindings.lua` with `o.bind(...)` to add a named binding or `o.rebind(...)` to replace a default; pick the plane by job.'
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

### Add screenshots to Super + Shift + S
<!-- {: .-snippet} -->

```lua
o.bind(
  "SUPER + SHIFT + S",
  "Screenshot",
  "omarchy-capture-screenshot"
)
```

**Adds the screenshot chord.** Put the line in `~/.config/hypr/bindings.lua` to bind screenshots to `Super + Shift + S`; use `o.rebind` to replace a default instead. See [Hotkeys](https://omarchy.org/manual/hotkeys/#how-hotkeys-are-laid-out).

### Add a binding on the right plane
<!-- {: .-snippet} -->

```lua
o.bind(
  "SUPER + SHIFT + R",
  "SSH",
  "alacritty -e ssh your-server"
)
```

**Picks the plane by job.** Apps go on `Super + Shift`, panels on `Super + Ctrl`; add `Alt` only for a variant, and never move an existing hotkey to make room. See [Hotkeys](https://omarchy.org/manual/hotkeys/#how-hotkeys-are-laid-out).

### Replace a default binding
<!-- {: .-snippet} -->

```lua
o.rebind(
  "SUPER + SHIFT + F",
  "File manager",
  { launch = "flea" }
)
```

**Replaces a default chord.** `o.rebind` takes the same arguments as `o.bind` and swaps the existing binding out. See [Hotkeys](https://omarchy.org/manual/hotkeys/#how-hotkeys-are-laid-out).

---
title: How to use Omarchy tmux keybindings
link_title: Omarchy tmux keybindings
subtitle: Ctrl+Space prefix panes
description: 'Omarchy tmux uses `Ctrl + Space` as prefix (`Ctrl + B` also works): `Prefix + v/h` split panes, `Prefix + x` kills one.'
layout: snippet
parent: /omarchy
category: Linux
logo: { src: /assets/logos/omarchy.svg }
created_at: 2026-12-13
updated: 2026-12-13
last_verified_with: "Omarchy 4.6.1."
links:
  - title: Tmux manual section
    url: https://omarchy.org/manual/hotkeys/#tmux
  - title: Omarchy cheatsheet
    url: /omarchy
---

## Tmux
<!-- {: .-snippets} -->

### Split and kill panes
<!-- {: .-snippet} -->

```text
Prefix = Ctrl + Space (Ctrl + B too)
Prefix + v   split beside
Prefix + h   split below
Prefix + x   kill pane
Prefix + z   zoom pane
Alt + Enter  split below, no prefix
Alt + Escape kill pane, no prefix
```

**Splits panes without the mouse.** The `Alt` rows need no prefix. See [Tmux](https://omarchy.org/manual/hotkeys/#tmux).

### Switch windows and sessions
<!-- {: .-snippet} -->

```text
Alt + 1…9          go to window
Alt + Left/Right   move between windows
Prefix + N / P     next / previous session
Prefix + d         detach
```

**Moves by keyboard.** Windows take `Alt` numbers; sessions cycle with `Prefix + N/P` or `Alt + Up/Down`. See [Tmux](https://omarchy.org/manual/hotkeys/#tmux).

### Copy mode and reload
<!-- {: .-snippet} -->

```text
Prefix + [   enter copy mode
Prefix + q   reload config
Prefix + ?   show keybindings
```

**Copies vi-style.** In copy mode, `v` begins a selection and `y` copies it. See [Tmux](https://omarchy.org/manual/hotkeys/#tmux).

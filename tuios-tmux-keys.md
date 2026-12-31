---
title: How to use tmux keys in TUIOS
link_title: Use tmux keys in TUIOS
subtitle: Reuse tmux keybindings
logo: { src: /assets/logos/tuios.svg }
category: Terminal
layout: snippet
parent: /tuios
description: "Run `tuios keybinds preset tmux` to use tmux keys; a tmux window maps to a TUIOS workspace and a tmux pane maps to a TUIOS window."
last_verified_with: "tuios 0.13.3."
created_at: 2026-12-18
updated: 2026-12-18
links:
  - title: Keybind presets
    url: https://tuios.dev/docs/keybindings#keybind-presets
  - title: Default keys
    url: https://tuios.dev/docs/default-keys
  - title: tmux manual
    url: https://man.openbsd.org/tmux
---

## tmux preset
<!-- {: .-snippets} -->

### Turn on the tmux preset
<!-- {: .-snippet} -->

```bash
tuios keybinds preset tmux
```
<!-- {: data-highlight="tuios keybinds preset tmux"} -->

**Switches to tmux keys.** Or press `U` in window mode, or set `keybindings.preset = "tmux"` in `config.toml`. See [Keybind presets](https://tuios.dev/docs/keybindings#keybind-presets).

### Map tmux concepts
<!-- {: .-snippet} -->

```text
# after Ctrl+B: tmux window = workspace
c       # new workspace
n / p   # next / previous workspace
%       # split left/right
"       # split top/bottom
x       # close window
```

**Maps tmux terms to TUIOS.** A tmux pane is a TUIOS window; `c` makes a workspace and `%` or `"` splits it. See [The tmux preset](https://tuios.dev/docs/keybindings#keybind-presets).

### See the differences
<!-- {: .-snippet} -->

```bash
tuios keybinds cheatsheet tmux
```
<!-- {: data-highlight="tuios keybinds cheatsheet tmux"} -->

**Lists what matches and moved.** Features whose keys tmux took move under `Ctrl+B Ctrl+T`; your own bindings still win. See [tmux preset keys](https://tuios.dev/docs/keybindings#keybind-presets).

### Send keys to a nested tmux
<!-- {: .-snippet} -->

```text
Ctrl+B Ctrl+B    # send literal Ctrl+B to pane
Ctrl+B Enter     # nest: send every key to pane
F12              # leave nest mode
```
<!-- {: data-highlight="Ctrl+B Enter"} -->

**Sends keys to inner tmux.** `Ctrl+B Ctrl+B` sends one literal `Ctrl+B` to the pane; `Ctrl+B Enter` enables nest mode and `F12` leaves it. See [Nest mode](https://tuios.dev/docs/keybindings#nest-mode).

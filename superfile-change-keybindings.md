---
title: How to change superfile keybindings
link_title: Change superfile keybindings
subtitle: Remap actions in TOML
logo: { src: /assets/logos/superfile.svg }
category: Terminal
layout: snippet
parent: /superfile
description: "Edit `~/.config/superfile/hotkeys.toml` and set `copy_items = ['y', '']` to rebind a superfile action; each action takes a list of key names."
last_verified_with: "superfile 1.6.1."
created_at: 2026-12-04
updated: 2026-12-04
links:
  - title: Custom hotkeys
    url: https://superfile.dev/configure/custom-hotkeys/
  - title: superfile cheatsheet
    url: /superfile
---

## Changing keybindings
<!-- {: .-snippets} -->

### Rebind an action
<!-- {: .-snippet} -->

#### ~/.config/superfile/hotkeys.toml

```toml
copy_items = ['y', '']
cut_items = ['x', '']
paste_items = ['p', '']
delete_items = ['d', '']
```
<!-- {: data-highlight="copy_items; cut_items; paste_items; delete_items"} -->

**Adds Vim-style file keys.** Each action takes a list of keys; the first entry cannot be empty, and `''` is only a placeholder. The docs include the full vim preset. See [Custom hotkeys](https://superfile.dev/configure/custom-hotkeys/).

### Use key names
<!-- {: .-snippet} -->

```toml
page_down = ['ctrl+shift+down', 'pgdown']
search_bar = ['/', '']
```
<!-- {: data-highlight="ctrl+shift+down"} -->

**Combines modifiers by name.** Write printable characters as-is and other keys as `enter`, `esc`, `space`, `pgup`, or `f1`, with modifiers ordered `ctrl`, `alt`, `shift`. See [Custom hotkeys](https://superfile.dev/configure/custom-hotkeys/).

### Add missing actions
<!-- {: .-snippet} -->

```bash
spf --fix-hotkeys
```
<!-- {: data-highlight="--fix-hotkeys"} -->

**Appends new defaults.** The rewrite keeps a backup and drops comments. See [Custom hotkeys](https://superfile.dev/configure/custom-hotkeys/).

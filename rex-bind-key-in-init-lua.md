---
title: How to bind a key in Rex init.lua
link_title: Bind a key in Rex
subtitle: Map keys with rex.bind
description: 'Add `rex.bind("cmd+d", "pane.split", { direction = "right" })` to `~/.config/rex/init.lua`, then run `rex config reload`.'
logo: { set: icon-park-outline, name: layout-one }
category: Terminal
layout: snippet
parent: /rex
last_verified_with: "rex 1.0.2-preview.3."
created_at: 2026-12-14
updated: 2026-12-14
last_verified_at: 2026-12-14
links:
  - title: Keyboard shortcuts
    url: https://www.superlogical.com/rex/docs/customize/keyboard-shortcuts
  - title: Configuration file
    url: https://www.superlogical.com/rex/docs/customize/config
---

## Binding keys
<!-- {: .-snippets} -->

### Bind a key to an action
<!-- {: .-snippet} -->

#### ~/.config/rex/init.lua

```lua
rex.bind("cmd+d", "pane.split",
  { direction = "right" })
```
<!-- {: data-highlight="rex.bind"} -->

**Binds a key.** The optional third argument is passed to that action; rebinding a default key replaces the default. See [keyboard shortcuts](https://www.superlogical.com/rex/docs/customize/keyboard-shortcuts#binding-a-key).

### Reload and check the config
<!-- {: .-snippet} -->

```bash
rex config check
rex config reload
```
<!-- {: data-highlight="rex config check; rex config reload"} -->

**Applies without a restart.** Rex doesn't watch the file, so reload after editing; `check` reports mistakes with file and line. See [configuration file](https://www.superlogical.com/rex/docs/customize/config#validation).

### Unbind a key
<!-- {: .-snippet} -->

```lua
rex.unbind("cmd+t", "client.tab.new")
```
<!-- {: data-highlight="rex.unbind"} -->

**Removes one binding.** Pass the action name to remove only that binding; the freed key then goes to the focused block. See [keyboard shortcuts](https://www.superlogical.com/rex/docs/customize/keyboard-shortcuts#removing-a-shortcut).

---
title: How to map keys in Neovim
link_title: Neovim keymaps
subtitle: Key mapping recipes
logo: { src: /assets/logos/neovim.svg }
category: Vim
layout: snippet
parent: /neovim
description: 'Run `vim.keymap.set("n", "<leader>w", "<cmd>write<CR>")` to map a normal-mode key; add `desc` for labels and `buffer = true` for one buffer.'
last_verified_with: "Neovim 0.12.0."
created_at: 2026-12-01
updated: 2026-12-01
last_verified_at: 2026-12-01
fragments:
  - "vim.keymap.set"
  - "vim.keymap.del"
  - "'n'"
  - "'v'"
  - "<leader>w"
  - "<leader>y"
  - "<leader>p"
  - "desc = 'Write'"
  - "buffer = true"
  - "'<cmd>write<CR>'"
  - "'\"+y'"
  - "'\"+p'"
links:
  - title: Neovim cheatsheet
    url: ./neovim
  - title: Key mappings
    url: https://neovim.io/doc/user/map.html
---

## Key maps
<!-- {: .-snippets} -->

### Map a key
<!-- {: .-snippet} -->

```lua
vim.keymap.set('n', '<leader>w',
  '<cmd>write<CR>',
  { desc = 'Write' })
```
<!-- {: data-highlight="vim.keymap.set"} -->

**Maps a normal-mode key.** `set()` takes mode, lhs, rhs, and options; `desc` labels the map. See [vim.keymap.set()](https://neovim.io/doc/user/lua.html).

### Map several modes
<!-- {: .-snippet} -->

```lua
vim.keymap.set({ 'n', 'v' },
  '<leader>y',
  '"+y')
```
<!-- {: data-highlight="'n', 'v'"} -->

**Maps several modes.** Pass a list of modes as the first argument. See [mapping modes](https://neovim.io/doc/user/map.html).

### Map one buffer
<!-- {: .-snippet} -->

```lua
vim.keymap.set('n', '<leader>p',
  '"+p',
  { buffer = true })
```
<!-- {: data-highlight="buffer = true"} -->

**Limits a map.** Use `true` for the current buffer or a number for another. See [buffer-local maps](https://neovim.io/doc/user/map.html).

### Remove a map
<!-- {: .-snippet} -->

```lua
vim.keymap.del('n', '<leader>w')
```
<!-- {: data-highlight="vim.keymap.del"} -->

**Deletes a mapping.** Use the same mode and lhs as `set()`. See [vim.keymap.del()](https://neovim.io/doc/user/lua.html).

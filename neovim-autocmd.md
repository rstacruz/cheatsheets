---
title: How to create autocmds in Neovim
link_title: Neovim autocmds
subtitle: Event-driven Lua callbacks
logo: { src: /assets/logos/neovim.svg }
category: Vim
layout: snippet
parent: /neovim
description: 'Run `vim.api.nvim_create_autocmd("BufWritePost", { callback = fn })` to react to file events; use `group`, `pattern`, and `buffer` to scope them.'
last_verified_with: "Neovim 0.12.0."
created_at: 2026-12-01
updated: 2026-12-01
last_verified_at: 2026-12-01
fragments:
  - "nvim_create_auto"
  - "nvim_create_augr"
  - "BufWritePost"
  - "BufEnter"
  - "pattern"
  - "callback"
  - "command"
  - "group"
  - "clear = true"
  - "buffer = 0"
  - "once = true"
  - "args.buf"
links:
  - title: Neovim cheatsheet
    url: ./neovim
  - title: Autocmds
    url: https://neovim.io/doc/user/autocmd.html
---

## Autocmds
<!-- {: .-snippets} -->

### Run a callback
<!-- {: .-snippet} -->

```lua
vim.api.nvim_create_autocmd(
  'BufWritePost', {
    pattern = '*.lua',
    callback = function(args)
      print(args.buf)
    end,
  })
```
<!-- {: data-highlight="nvim_create_autocmd"} -->

**Runs code on an event.** `callback` receives a table with the buffer and matched pattern. See [autocmd events](https://neovim.io/doc/user/autocmd.html).

### Group autocmds
<!-- {: .-snippet} -->

```lua
local group = vim.api.nvim_create_augroup(
  'LuaEdits',
  { clear = true })

vim.api.nvim_create_autocmd('BufWritePost', {
  group = group,
  command = 'echo "saved"',
})
```
<!-- {: data-highlight="nvim_create_augroup"} -->

**Groups commands for reloads.** `clear = true` removes earlier commands in the group. See [autocmd groups](https://neovim.io/doc/user/autocmd.html).

### Watch one buffer
<!-- {: .-snippet} -->

```lua
vim.api.nvim_create_autocmd('BufEnter', {
  buffer = 0,
  once = true,
  callback = function() print('enter') end,
})
```
<!-- {: data-highlight="buffer = 0; once = true"} -->

**Scopes an autocmd.** `buffer = 0` watches the current buffer and `once = true` runs it once. See [autocmd events](https://neovim.io/doc/user/autocmd.html).

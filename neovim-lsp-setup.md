---
title: How to set up LSP in Neovim
link_title: Neovim LSP setup
subtitle: Built-in language server client
logo: { src: /assets/logos/neovim.svg }
category: Vim
layout: snippet
parent: /neovim
description: 'Run `vim.lsp.config("lua_ls", {})` then `vim.lsp.enable("lua_ls")` to start a built-in server in Neovim 0.11+; map `vim.lsp.buf.*` for navigation.'
last_verified_with: "Neovim 0.12.0."
created_at: 2026-12-01
updated: 2026-12-01
last_verified_at: 2026-12-01
fragments:
  - "vim.lsp.config"
  - "vim.lsp.enable"
  - "lua_ls"
  - "settings = {}"
  - "vim.lsp.buf.*"
  - "'gd'"
  - "'K'"
  - "'<leader>f'"
  - ":checkhealth"
  - "vim.lsp"
  - "get_clients()"
  - "#vim.lsp"
links:
  - title: Neovim cheatsheet
    url: ./neovim
  - title: LSP client
    url: https://neovim.io/doc/user/lsp.html
---

## LSP setup
<!-- {: .-snippets} -->

### Enable a server
<!-- {: .-snippet} -->

```lua
vim.lsp.config('lua_ls', {
  settings = { Lua = {} },
})

vim.lsp.enable('lua_ls')
```
<!-- {: data-highlight="vim.lsp.enable"} -->

**Enables a language server.** `config()` sets options; `enable()` starts the server when its command is available. See [LSP client](https://neovim.io/doc/user/lsp.html).

### Map LSP actions
<!-- {: .-snippet} -->

```lua
vim.keymap.set('n', 'gd',
  vim.lsp.buf.definition)

vim.keymap.set('n', 'K',
  vim.lsp.buf.hover)

vim.keymap.set('n', '<leader>f',
  vim.lsp.buf.format)
```
<!-- {: data-highlight="vim.lsp.buf.definition; vim.lsp.buf.hover; vim.lsp.buf.format"} -->

**Maps LSP actions.** These functions work after a server attaches to the buffer. See [LSP methods](https://neovim.io/doc/user/lsp.html).

### Check the client
<!-- {: .-snippet} -->

```vim
:checkhealth vim.lsp

:lua print(#vim.lsp.get_clients())
```
<!-- {: data-highlight=":checkhealth vim.lsp"} -->

**Checks the LSP client.** Health shows server availability; `get_clients()` lists active clients. See [LSP debugging](https://neovim.io/doc/user/lsp.html).

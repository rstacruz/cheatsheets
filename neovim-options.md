---
title: How to set options in Neovim
link_title: Neovim options
subtitle: Global, local, and list options
logo: { src: /assets/logos/neovim.svg }
category: Vim
layout: snippet
parent: /neovim
description: 'Use `vim.opt.number = true` to set an option, `vim.bo[buf]` and `vim.wo[win]` for local scopes, and `:append()` for list options.'
last_verified_with: "Neovim 0.12.0."
created_at: 2026-12-01
updated: 2026-12-01
last_verified_at: 2026-12-01
fragments:
  - "vim.opt"
  - "vim.opt.number"
  - "expandtab"
  - "shiftwidth"
  - "vim.bo[0]"
  - "vim.wo[0]"
  - "vim.go"
  - "vim.o"
  - "formatoptions"
  - ":append('j')"
  - ":remove('c')"
  - ":get()"
links:
  - title: Neovim cheatsheet
    url: ./neovim
  - title: Options
    url: https://neovim.io/doc/user/options.html
---

## Options
<!-- {: .-snippets} -->

### Set an option
<!-- {: .-snippet} -->

```lua
vim.opt.number = true

vim.opt.expandtab = true

vim.opt.shiftwidth = 2
```
<!-- {: data-highlight="vim.opt.number"} -->

**Sets an option.** `vim.opt` updates values without `:set`. See [options](https://neovim.io/doc/user/options.html).

### Set a scoped option
<!-- {: .-snippet} -->

```lua
vim.bo[0].filetype = 'lua'

vim.wo[0].wrap = false

vim.go.tabline = ''
```
<!-- {: data-highlight="vim.bo[0]; vim.wo[0]; vim.go"} -->

**Targets a scope.** `vim.bo` is buffer-local, `vim.wo` window-local, and `vim.go` global-only. See [option scopes](https://neovim.io/doc/user/options.html).

### Edit a list option
<!-- {: .-snippet} -->

```lua
vim.opt.formatoptions:append('j')

vim.opt.formatoptions:remove('c')
```
<!-- {: data-highlight=":append('j'); :remove('c')"} -->

**Edits list options.** `append()` and `remove()` change one value; `get()` reads the list. See [vim.opt](https://neovim.io/doc/user/lua.html).

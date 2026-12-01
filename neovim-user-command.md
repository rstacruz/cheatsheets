---
title: How to create user commands in Neovim
link_title: Neovim user commands
subtitle: Custom Ex commands in Lua
logo: { src: /assets/logos/neovim.svg }
category: Vim
layout: snippet
parent: /neovim
description: 'Run `vim.api.nvim_create_user_command("Greet", fn, {})` to add `:Greet`; use `nargs`, `complete`, and `range` to accept arguments and line ranges.'
last_verified_with: "Neovim 0.12.0."
created_at: 2026-12-01
updated: 2026-12-01
last_verified_at: 2026-12-01
fragments:
  - "nvim_create_user"
  - ":Greet"
  - ":Todo"
  - ":Upper"
  - "nargs"
  - "complete"
  - "range = true"
  - "opts.args"
  - "opts.line1"
  - "opts.line2"
  - "vim.fn.getline"
  - "vim.fn.setline"
links:
  - title: Neovim cheatsheet
    url: ./neovim
  - title: User commands
    url: https://neovim.io/doc/user/map.html
---

## User commands
<!-- {: .-snippets} -->

### Add a command
<!-- {: .-snippet} -->

```lua
vim.api.nvim_create_user_command('Greet',
  function() print('Hello') end, {})
```
<!-- {: data-highlight="nvim_create_user_command"} -->

**Adds an Ex command.** The function runs when `:Greet` is typed. See [user commands](https://neovim.io/doc/user/map.html).

### Accept an argument
<!-- {: .-snippet} -->

```lua
vim.api.nvim_create_user_command('Todo',
  function(opts) print(opts.args) end,
  {
    nargs = 1,
    complete = 'file',
  })
```
<!-- {: data-highlight="nargs = 1"} -->

**Accepts one argument.** `opts.args` holds the text; `complete = 'file'` enables file completion. See [command arguments](https://neovim.io/doc/user/map.html).

### Handle a range
<!-- {: .-snippet} -->

```lua
vim.api.nvim_create_user_command('Upper',
  function(opts)
    for ln = opts.line1, opts.line2 do
      local line = vim.fn.getline(ln)
      vim.fn.setline(ln, line:upper())
    end
  end, { range = true })
```
<!-- {: data-highlight="range = true"} -->

**Handles a line range.** `opts.line1` and `opts.line2` carry the range. See [command range](https://neovim.io/doc/user/map.html).

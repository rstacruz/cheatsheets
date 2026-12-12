---
title: Neovim
subtitle: Lua-configured Vim fork
logo: { src: /assets/logos/neovim.svg }
category: Vim
created_at: 2026-12-01
updated: 2026-12-13
last_verified_at: 2026-12-13
last_verified_with: "Neovim 0.13.0."
tier: t1
fragments:
  - "vim.opt"
  - "vim.keymap.set"
  - "vim.api"
  - "init.lua"
  - "vim.lsp.enable"
  - "nvim_create_auto"
  - "vim.fn"
  - "vim.cmd"
  - "vim.g.mapleader"
  - "<leader>"
  - ":checkhealth"
  - ":Tutor"
  - "vim.notify"
  - "vim.diagnostic"
  - "vim.treesitter"
  - "stdpath('config'"
intro: |
  Neovim is a Vim fork configured in Lua. This sheet covers init.lua, options, keymaps, autocmds, LSP, and the vim.* API.
links:
  - title: Neovim documentation
    url: https://neovim.io/doc/user/
  - title: Lua guide
    url: https://neovim.io/doc/user/lua-guide.html
  - title: LSP client
    url: https://neovim.io/doc/user/lsp.html
---

## Getting started

<!-- {: .-three-column} -->

### Start Neovim

```bash
# default config
nvim
```
<!-- {: data-highlight="nvim"} -->

```bash
# open a file
nvim file.lua
```
<!-- {: data-highlight="nvim file.lua"} -->

```bash
# test one config
nvim -u init.lua
```
<!-- {: data-highlight="-u"} -->

```bash
# no config/plugins
nvim --clean
```
<!-- {: data-highlight="--clean"} -->

`--clean` skips user config, plugins, and shada; use `-u` to test a single init file.

See: [Starting Neovim](https://neovim.io/doc/user/starting.html)

### Built-in tutor

```vim
:Tutor
```
<!-- {: data-highlight=":Tutor"} -->

`:Tutor` opens the built-in interactive lesson.

See: [Tutor](https://neovim.io/doc/user/usr_01.html)

## Vim basics

### Motions

| Key             | Move                  |
| --------------- | --------------------- |
| `h` `j` `k` `l` | Left, down, up, right |
| `w` `b`         | Next/previous word    |
| `gg` `G`        | First/last line       |
<!-- {: .-shortcuts .-headers} -->

Normal-mode keys move the cursor.

See: [Navigating](./vim#navigating)

### Editing

| Key      | Action                |
| -------- | --------------------- |
| `i`      | Insert before cursor  |
| `Esc`    | Return to normal mode |
| `dd`     | Delete a line         |
| `yy` `p` | Yank, then paste      |
| `:wq`    | Save and quit         |
<!-- {: .-shortcuts .-headers} -->

Everyday edits use normal-mode operators.

See: [Editing](./vim#editing)

[Vim cheatsheet](./vim)
<!-- {: .-crosslink} -->

## Config file

<!-- {: .-three-column} -->

### init.lua layout

```text
~/.config/nvim/
├── init.lua
└── lua/
```
<!-- {: data-highlight="init.lua"} -->

Neovim loads `init.lua` from `stdpath('config')` (`~/.config/nvim` on Linux); `require()` resolves modules from `lua/`.

See: [Lua guide](https://neovim.io/doc/user/lua-guide.html)

### Leader and options

```lua
vim.g.mapleader = ' '
vim.g.maplocalleader = ','
vim.opt.number = true
```
<!-- {: data-highlight="vim.g.mapleader"} -->

Set the leader before defining maps; it expands to `<leader>` in key strings.

See: [Map leader](https://neovim.io/doc/user/map.html#mapleader)

### Local modules

#### lua/options.lua

```lua
vim.opt.number = true
return { loaded = true }
```

#### Load

```lua
require('options') -- cached once
```
<!-- {: data-highlight="require('options')"} -->

`require()` runs a module once and reuses its return value afterwards.

See: [Lua modules](https://neovim.io/doc/user/lua-guide.html)

## Options

<!-- {: .-three-column} -->

### Set options

```lua
vim.opt.number = true
vim.opt.relativenumber = true
vim.opt.expandtab = true
vim.opt.shiftwidth = 2
```
<!-- {: data-highlight="vim.opt"} -->

`vim.opt` assigns option values that take effect immediately.

See: [Options](https://neovim.io/doc/user/options.html)

### Scopes

```lua
vim.bo[0].filetype = 'lua'
vim.wo[0].wrap = false
vim.go.tabline = ''
vim.o.laststatus = 3
```
<!-- {: data-highlight="vim.bo[0]; vim.wo[0]; vim.go; vim.o"} -->

#### Option scopes

| API         | Scope           |
| ----------- | --------------- |
| `vim.o`     | global value    |
| `vim.go`    | global-only     |
| `vim.bo[buf]` | buffer-local  |
| `vim.wo[win]` | window-local  |
<!-- {: .-headers} -->

`vim.g` holds global variables rather than options.

See: [Option scopes](https://neovim.io/doc/user/options.html)

### List options

```lua
vim.opt.formatoptions:append('j')

vim.opt.formatoptions:remove('c')

vim.opt.formatoptions:prepend('r')
```
<!-- {: data-highlight=":append; :remove"} -->

`:get()` reads the current list; the mutation methods change one value.

See: [vim.opt](https://neovim.io/doc/user/lua.html)

## Keymaps

<!-- {: .-three-column} -->

### Map a key

```lua
vim.keymap.set('n', '<leader>w',
  '<cmd>write<CR>',
  { desc = 'Write' })
```
<!-- {: data-highlight="vim.keymap.set"} -->

`set()` takes mode, lhs, rhs, and options such as `desc`.

See: [vim.keymap.set()](https://neovim.io/doc/user/lua.html)

### Modes and buffer-local

```lua
vim.keymap.set(
  { 'n', 'v' },
  '<leader>y',
  '"+y')

vim.keymap.set(
  'n',
  '<leader>p',
  '"+p',
  { buf = 0 })
```
<!-- {: data-highlight="{ 'n', 'v' }"} -->

A mode list maps several modes; `buf = 0` scopes a map to the current buffer.

See: [Key mappings](https://neovim.io/doc/user/map.html)

### Leader and descriptions

```lua
vim.g.mapleader = ' '

vim.keymap.set('n', '<leader>f',
  function() print('find') end,
  { desc = 'Find files' })
```
<!-- {: data-highlight="desc = 'Find files'"} -->

`desc` labels the map in `:map` listings and picker UIs.

See: [Map leader](https://neovim.io/doc/user/map.html#mapleader)

### Remove maps

```lua
vim.keymap.del('n', '<leader>w')

vim.keymap.del('n', '<leader>p',
  { buf = 0 })
```
<!-- {: data-highlight="vim.keymap.del"} -->

Delete maps with the same mode and lhs used when creating them.

See: [vim.keymap.del()](https://neovim.io/doc/user/lua.html)

## Autocmds

<!-- {: .-three-column} -->

### Create an autocmd

```lua
vim.api.nvim_create_autocmd(
  'BufWritePost', {
    pattern = '*.lua',
    callback = function()
      vim.notify('Saved Lua')
    end,
  })
```
<!-- {: data-highlight="nvim_create_autocmd"} -->

`callback` receives an event table with the buffer and matched pattern.

See: [Autocmds](https://neovim.io/doc/user/autocmd.html)

### Groups and patterns

```lua
local group = vim.api.nvim_create_augroup(
  'LuaEdits',
  { clear = true })

vim.api.nvim_create_autocmd(
  'BufWritePost', {
    group = group,
    pattern = '*.lua',
    command = 'echo "saved"',
  })
```
<!-- {: data-highlight="nvim_create_augroup; group = group"} -->

Groups clear older autocmds on reload; patterns match file names.

See: [Autocmd groups](https://neovim.io/doc/user/autocmd.html)

### Buffer-local events

```lua
vim.api.nvim_create_autocmd('BufEnter', {
  buf = 0,
  once = true,
  callback = function(args)
    print(args.buf)
  end,
})
```
<!-- {: data-highlight="buf = 0; once = true"} -->

`buf = 0` watches the current buffer; `once = true` runs the command once.

See: [Autocmd events](https://neovim.io/doc/user/autocmd.html)

## Commands

<!-- {: .-three-column} -->

### User commands

```lua
vim.api.nvim_create_user_command('Greet',
  function() print('Hello') end, {})
```
<!-- {: data-highlight="nvim_create_user_command"} -->

`Greet` becomes `:Greet`, callable from Ex and keymaps.

See: [User commands](https://neovim.io/doc/user/map.html)

### Arguments and completion

```lua
vim.api.nvim_create_user_command('Todo',
  function(opts) print(opts.args) end,
  {
    nargs = 1,
    complete = 'file',
  })
```
<!-- {: data-highlight="nargs = 1; complete = 'file'"} -->

`opts.args` holds the arguments; `complete` supplies tab completion.

See: [Command arguments](https://neovim.io/doc/user/map.html)

### Lua function with a range

```lua
vim.api.nvim_create_user_command('Upper',
  function(opts)
    for ln = opts.line1, opts.line2 do
      local line = vim.fn.getline(ln)
      vim.fn.setline(ln,
        line:upper())
    end
  end, { range = true })
```
<!-- {: data-highlight="range = true"} -->

With `range = true`, `opts.line1` and `opts.line2` hold the range.

See: [Command range](https://neovim.io/doc/user/map.html)

## Buffers and windows

<!-- {: .-three-column} -->

### Current handles

```lua
local buf = vim.api.nvim_get_current_buf()
local win = vim.api.nvim_get_current_win()
print(buf, win)
```
<!-- {: data-highlight="nvim_get_current_buf"} -->

Most API calls take numeric buffer and window handles; `0` means current.

See: [API](https://neovim.io/doc/user/api.html)

### Create and iterate

```lua
local scratch = vim.api.nvim_create_buf(
  false, true)

local bufs = vim.api.nvim_list_bufs()

for _, buf in ipairs(bufs) do
  print(vim.api.nvim_buf_is_loaded(buf))
end
```
<!-- {: data-highlight="nvim_create_buf; nvim_list_bufs"} -->

`nvim_create_buf(false, true)` makes an unlisted scratch buffer.

See: [Buffer API](https://neovim.io/doc/user/api.html)

### Buffer options and lines

```lua
local buf = vim.api.nvim_get_current_buf()

vim.bo[buf].filetype = 'lua'

vim.api.nvim_buf_set_lines(buf, 0, -1,
  false, { 'local ok = true' })

local lines = vim.api.nvim_buf_get_lines(
  buf, 0, -1, false)
```
<!-- {: data-highlight="nvim_buf_set_lines; nvim_buf_get_lines"} -->

Buffer-local options use `vim.bo[buf]`; line ranges end exclusive.

See: [Buffer lines](https://neovim.io/doc/user/api.html)

## LSP

<!-- {: .-three-column} -->

### Enable a server

```lua
vim.lsp.config('lua_ls', {
  settings = { Lua = {} },
})
vim.lsp.enable('lua_ls')
```
<!-- {: data-highlight="vim.lsp.config; vim.lsp.enable"} -->

`vim.lsp.enable()` needs no plugin. Server configs (`cmd`, `filetypes`) come from `lsp/<name>.lua` on your `runtimepath` (directories Neovim searches for runtime files, e.g. via nvim-lspconfig), or from your own `vim.lsp.config()` call.

See: [LSP client](https://neovim.io/doc/user/lsp.html)

### Buffer maps

```lua
vim.keymap.set('n', 'gd',
  vim.lsp.buf.definition,
  { desc = 'Definition' })

vim.keymap.set('n', 'K',
  vim.lsp.buf.hover,
  { desc = 'Hover' })

vim.keymap.set('n', '<leader>f',
  vim.lsp.buf.format,
  { desc = 'Format' })
```
<!-- {: data-highlight="vim.lsp.buf.definition; vim.lsp.buf.hover; vim.lsp.buf.format"} -->

#### Defaults

| Key   | Action           |
| ----- | ---------------- |
| `K`   | Hover            |
| `grr` | References       |
| `grn` | Rename           |
| `gra` | Code actions     |
| --- | --- |
| `gri` | Implementation   |
| `grt` | Type definition  |
| `grx` | Run code lens    |
| `gO`  | Document symbols |
<!-- {: .-shortcuts .-headers} -->

`grr`, `grn`, … and `gO` are created at startup; `K` is buffer-local once LSP attaches.

See: [LSP methods](https://neovim.io/doc/user/lsp.html), [LSP defaults](https://neovim.io/doc/user/lsp.html#lsp-defaults)

## Diagnostics and treesitter

<!-- {: .-three-column} -->

### Diagnostic config

```lua
vim.diagnostic.config({
  virtual_text = true,
  signs = true,
  update_in_insert = false,
})
```
<!-- {: data-highlight="vim.diagnostic.config"} -->

Configures how issues are displayed; defaults apply when no config is given.

See: [Diagnostics](https://neovim.io/doc/user/diagnostic.html)

### Floating diagnostics

```lua
vim.keymap.set('n', '<leader>d',
  vim.diagnostic.open_float)

vim.keymap.set('n', ']d', function()
  vim.diagnostic.jump({ count = 1 })
end)

vim.keymap.set('n', '[d', function()
  vim.diagnostic.jump({ count = -1 })
end)
```
<!-- {: data-highlight="vim.diagnostic.open_float; vim.diagnostic.jump"} -->

Open details for the current line; `count` moves forward or back between diagnostics.

See: [Diagnostic API](https://neovim.io/doc/user/diagnostic.html)

### Treesitter highlighting

```lua
local buf = vim.api.nvim_get_current_buf()
vim.treesitter.start(buf, 'lua')
vim.treesitter.stop(buf)
```
<!-- {: data-highlight="vim.treesitter.start"} -->

Starts built-in highlighting for a language; a parser for `lua` must exist.

See: [Treesitter](https://neovim.io/doc/user/treesitter.html)

## Calling Vim from Lua

### Vimscript bridge

#### vim.fn

```lua
local cwd = vim.fn.getcwd()

local path = vim.fn.expand('%:p')
```
<!-- {: data-highlight="vim.fn.getcwd"} -->

#### vim.cmd

```lua
vim.cmd('set number')

vim.cmd.edit('notes.md')
```
<!-- {: data-highlight="vim.cmd.edit"} -->

Call Vim functions with `vim.fn`; run Ex commands with `vim.cmd` (or `vim.cmd[[...]]`).

See: [Lua bridge](https://neovim.io/doc/user/lua.html), [Vimscript cheatsheet](./vimscript)

### Lua helpers

#### vim.notify

```lua
vim.notify('Done', vim.log.levels.INFO)
```
<!-- {: data-highlight="vim.notify"} -->

#### vim.tbl_*

```lua
local defaults = { width = 60 }
local opts = vim.tbl_extend('force',
  defaults, { width = 80 })
local names = { 'a.lua', 'b.txt' }
local files = vim.tbl_filter(function(f)
  return f:match('%.lua$')
end, names)
```
<!-- {: data-highlight="vim.tbl_extend; vim.tbl_filter"} -->

#### vim.uv

```lua
local home = vim.uv.os_homedir()
```
<!-- {: data-highlight="vim.uv.os_homedir"} -->

`notify()` shows messages, `vim.tbl_*` helpers transform tables, and `vim.uv` exposes libuv.

See: [Lua library](https://neovim.io/doc/user/lua.html), [Lua cheatsheet](./lua)

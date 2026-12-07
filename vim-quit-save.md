---
title: How to save and quit Vim
link_title: Vim quit and save
subtitle: Save, quit, or discard changes
logo: { src: /assets/logos/vim.svg }
category: Vim
layout: snippet
parent: /vim
description: 'Run `:wq` in Vim to save and quit; use `:q!` to quit without saving, or `ZZ` and `ZQ` as normal-mode shortcuts.'
last_verified_with: "Vim 9.2, Neovim 0.12.6."
created_at: 2026-12-07
updated: 2026-12-07
links:
  - title: Vim writing and quitting help
    url: https://vimhelp.org/editing.txt.html#write-quit
  - title: Vim cheatsheet
    url: /vim
---

## Quit and save
<!-- {: .-snippets} -->

### Save and quit
<!-- {: .-snippet} -->

```vim
:wq
ZZ
:w
:q
:q!
ZQ
```
<!-- {: data-highlight=":wq; ZZ"} -->

**Saves and quits.** `:wq` writes and closes the window; `ZZ` does so only when changed. `:w` writes, `:q` closes an unchanged window, `:q!` discards changes, and `ZQ` quits without saving. See [writing and quitting](https://vimhelp.org/editing.txt.html#write-quit).

### Quit all windows
<!-- {: .-snippet} -->

```vim
:qa
:qa!
```
<!-- {: data-highlight=":qa; :qa!"} -->

**Closes every window.** `:qa` fails when a buffer has unsaved changes; `:qa!` discards them all and exits. See [quitting all windows](https://vimhelp.org/editing.txt.html#%3Aqa).

### Save a copy
<!-- {: .-snippet} -->

```vim
:w new-file
```
<!-- {: data-highlight=":w new-file"} -->

**Writes to another path.** The buffer keeps editing the original file; `:w! new-file` overwrites an existing one. See [`:w`](https://vimhelp.org/editing.txt.html#%3Aw).

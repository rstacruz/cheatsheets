---
title: How to alias ls to eza in your shell
link_title: Alias ls to eza
subtitle: Replace ls in your shell
description: 'Alias `ls` to `eza -l --icons --git` in Bash, zsh, or Fish for daily listings, and keep `/bin/ls` in scripts where flag compatibility matters.'
layout: snippet
parent: /eza
category: Linux
logo: { set: icon-park-outline, name: folder }
created_at: 2026-12-12
updated: 2026-12-12
last_verified_with: "eza 0.23.5."
links:
  - title: eza manual
    url: https://github.com/eza-community/eza/blob/main/man/eza.1.md
  - title: eza cheatsheet
    url: /eza
---

## Alias ls to eza
<!-- {: .-snippets} -->

### Bash and zsh

<!-- {: .-snippet} -->

```sh
alias ls='eza -l --icons --git'
alias la='eza -la --icons --git'
alias lt='eza -T --level=2 --icons'
```

**Makes eza the default.** `ls` becomes the long, icon, Git listing; `la` adds dotfiles and `lt` shows a shallow tree. Put these in `~/.bashrc` or `~/.zshrc`. See [manual](https://github.com/eza-community/eza/blob/main/man/eza.1.md#examples).

### Fish

<!-- {: .-snippet} -->

```fish
alias ls 'eza -l --icons --git'
alias la 'eza -la --icons --git'
alias lt 'eza -T --level=2 --icons'
```

**Same aliases, Fish syntax.** Fish `alias` takes no `=`; add the lines to `~/.config/fish/config.fish`. See [manual](https://github.com/eza-community/eza/blob/main/man/eza.1.md#examples).

### Keep ls in scripts

<!-- {: .-snippet} -->

```bash
/bin/ls -l
```

**Stays portable in scripts.** eza accepts most `ls` flags but is not flag-compatible, so scripts should call the real `ls`. See [manual](https://github.com/eza-community/eza/blob/main/man/eza.1.md#eza_strict).

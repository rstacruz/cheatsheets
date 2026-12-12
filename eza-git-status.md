---
title: How to show Git status in eza listings
link_title: eza Git status
subtitle: Status letters per file
description: 'Run `eza -l --git` inside a repo to add staged and unstaged status letters per file; `M` modified, `N` new, `I` ignored, `-` unchanged.'
layout: snippet
parent: /eza
category: Linux
logo: { set: icon-park-outline, name: folder }
created_at: 2026-12-12
updated: 2026-12-12
last_verified_with: "eza 0.23.5."
links:
  - title: eza manual
    url: https://github.com/eza-community/eza/blob/main/man/eza.1.md#long-view-options
  - title: eza cheatsheet
    url: /eza
---

## Git status
<!-- {: .-snippets} -->

### Per-file status

<!-- {: .-snippet} -->

```bash
eza -l --git
```

#### Output

```text
.rw-r--r-- 11 rsc 12 Dec 22:18 NM README.md

src:
.rw-r--r-- 15 rsc 12 Dec 22:18 N- lib.rs
.rw-r--r-- 13 rsc 12 Dec 22:18 N- main.rs
```

**Shows staged then unstaged.** `NM` is new in the index, modified in the worktree; `N-` is staged only. `-` means unchanged in that column. See [manual](https://github.com/eza-community/eza/blob/main/man/eza.1.md#long-view-options).

### Per-repository status

<!-- {: .-snippet} -->

```bash
eza -l --git-repos ~/src
eza -l --git-repos-no-status ~/src
```

**Marks repos clean or dirty.**
 `|` is clean, `+` dirty, `~` unknown. The no-status form only marks repo roots, which is much faster. See [manual](https://github.com/eza-community/eza/blob/main/man/eza.1.md#long-view-options).

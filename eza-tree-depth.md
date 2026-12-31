---
title: How to show a directory tree with eza
link_title: eza tree view
subtitle: Tree listings at any depth
description: 'Run `eza -T --level=2 src` for a directory tree two levels deep; raise the level for deeper repos, or add git-ignore filtering to skip ignored files.'

layout: snippet
parent: /eza
category: Linux
logo: { set: icon-park-outline, name: folder }
created_at: 2026-12-12
updated: 2026-12-12
last_verified_with: "eza 0.23.5."
links:
  - title: eza manual
    url: https://github.com/eza-community/eza/blob/main/man/eza.1.md#display-options
  - title: eza cheatsheet
    url: /eza
---

## Directory tree
<!-- {: .-snippets} -->

### Tree two levels deep

<!-- {: .-snippet} -->

```bash
eza -T --level=2 src
```

#### Output

```text
src
└── a
    ├── b
    └── file.txt
```


**Recurses as a tree.** `-T` replaces the flat grid with nested branches, and `--level=2` stops two levels below the argument. See [manual](https://github.com/eza-community/eza/blob/main/man/eza.1.md#display-options).

### Deeper and long trees


<!-- {: .-snippet} -->

```bash
eza -T --level=3
eza -lT --level=2
```

**Caps the recursion.** Raise `--level` for deeper repos; `-lT` keeps the long columns (size, owner, date) on every tree entry. See [manual](https://github.com/eza-community/eza/blob/main/man/eza.1.md#filtering-and-sorting-options).

### Skip ignored files

<!-- {: .-snippet} -->

```bash
eza -T --git-ignore --level=2
```

**Drops ignored paths.** `node_modules`, `build/`, and other `.gitignore` matches never enter the tree, so the shape stays readable. See [manual](https://github.com/eza-community/eza/blob/main/man/eza.1.md#filtering-and-sorting-options).

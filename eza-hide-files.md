---
title: How to hide files in eza listings
link_title: Hide files in eza
subtitle: Exclude ignored and matched files
description: "Hide files with `eza --git-ignore` for Git-ignored paths or `eza -I '*.log|build'` to exclude names matching pipe-separated globs."
layout: snippet
parent: /eza
category: Linux
logo: { set: icon-park-outline, name: folder }
created_at: 2026-12-12
updated: 2026-12-12
last_verified_with: "eza 0.23.5."
links:
  - title: eza manual
    url: https://github.com/eza-community/eza/blob/main/man/eza.1.md#filtering-and-sorting-options
  - title: eza cheatsheet
    url: /eza
---

## Hide files
<!-- {: .-snippets} -->

### Skip Git-ignored files

<!-- {: .-snippet} -->

#### Before

```text
Cargo.toml  docs         README.md
debug.log   readme-link  src
```

#### After

```bash
eza --git-ignore
```

#### Output

```text
Cargo.toml
docs
readme-link -> README.md
README.md
src
```

**Drops Git-ignored files.** Anything `.gitignore` matches (here `debug.log`) disappears; needs a `[+git]` build. See [manual](https://github.com/eza-community/eza/blob/main/man/eza.1.md#filtering-and-sorting-options).

### Exclude by glob

<!-- {: .-snippet} -->

```bash
eza -I '*.log'
eza -I '*.log|build'
```

**Hides matching names.** `-I` takes pipe-separated globs, so add `|build` to drop a directory name too. Combine with `--git-ignore` for both. See [manual](https://github.com/eza-community/eza/blob/main/man/eza.1.md#filtering-and-sorting-options).

### Clean tree output

<!-- {: .-snippet} -->

```bash
eza -T --git-ignore -I 'build' \
  --level=2
```

**Keeps trees readable.** Ignored paths and the named glob vanish from every branch, which matters most in generated folders. See [manual](https://github.com/eza-community/eza/blob/main/man/eza.1.md#filtering-and-sorting-options).

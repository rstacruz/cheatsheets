---
title: How to use Weavon as pandoc
link_title: Weavon drop-in mode
subtitle: Pandoc compatibility mode
category: Markup
layout: snippet
parent: /pandoc
description: 'Run `weavon setup pandoc` to make a `pandoc` link that runs Weavon in Pandoc 3.15 compatibility mode.'
last_verified_with: "Pandoc 3.15, Weavon 0.3.3."
created_at: 2026-12-06
updated: 2026-12-27
last_verified_at: 2026-12-27
links:
  - title: Weavon drop-in mode
    url: https://github.com/weavon/weavon#drop-in-pandoc
  - title: Pandoc cheatsheet
    url: /pandoc
---

## Drop in as pandoc
<!-- {: .-snippets} -->

### Enable drop-in mode
<!-- {: .-snippet} -->

```bash
weavon setup pandoc
```
<!-- {: data-highlight="setup pandoc"} -->

**Links `pandoc` to Weavon.** Another `pandoc` in that folder is saved as `pandoc.weavon-saved`; add `--undo` to restore it. See [Drop-in Pandoc](https://github.com/weavon/weavon#drop-in-pandoc).

### Install with drop-in mode
<!-- {: .-snippet} -->

```bash
curl -fsSL https://weavon.org/install.sh |
  sh -s -- --as-pandoc
```

**Installs and links Weavon.** It also adds `~/.local/bin` to `$PATH` in your shell profile. See [Weavon install](https://weavon.org/install.html).

### Check the mode
<!-- {: .-snippet} -->

```bash
pandoc --version
```

#### Output

```text
pandoc 3.15
Weavon 0.3.3 (compatible with Pandoc 3.15)
```

**Shows the compatibility banner.** The `pandoc` name selects compat mode. See [Drop-in Pandoc](https://github.com/weavon/weavon#drop-in-pandoc).

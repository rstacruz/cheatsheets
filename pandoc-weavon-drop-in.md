---
title: How to use Weavon as pandoc
link_title: Weavon drop-in mode
subtitle: Weavon as pandoc
category: Markup
layout: snippet
parent: /pandoc
description: 'Run `weavon setup --as-pandoc` to make a `pandoc` link that runs Weavon in Pandoc 3.13 compatibility mode.'
last_verified_with: "Pandoc 3.13, Weavon 0.2.0."
created_at: 2026-12-06
updated: 2026-12-06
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
weavon setup --as-pandoc
```
<!-- {: data-highlight="--as-pandoc"} -->

**Links `pandoc` to Weavon.** The link goes beside the program, or into `~/.local/bin`. See [Drop-in Pandoc](https://github.com/weavon/weavon#drop-in-pandoc).

### Install with drop-in mode
<!-- {: .-snippet} -->

```bash
curl -fsSL https://weavon.org/install.sh |
  sh -s -- --as-pandoc
```

**Installs and links Weavon.** Add `~/.local/bin` to `$PATH` first. See [Weavon install](https://weavon.org/install.html).

### Check the mode
<!-- {: .-snippet} -->

```bash
pandoc --version
```

#### Output

```text
pandoc 3.13
Weavon 0.2.0 (compatible with Pandoc 3.13)
```

**Shows the compatibility banner.** The first line says `pandoc 3.13`; the second names Weavon. See [Drop-in Pandoc](https://github.com/weavon/weavon#drop-in-pandoc).

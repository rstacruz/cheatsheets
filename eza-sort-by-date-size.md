---
title: How to sort eza listings by date or size
link_title: Sort eza listings
subtitle: Newest and largest first
description: 'Sort with `eza -l -s modified -r` for newest first or `eza -l -s size -r` for largest first; reverse any other sort field the same way.'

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

## Sort listings
<!-- {: .-snippets} -->

### Newest first

<!-- {: .-snippet} -->

```bash
eza -l -s modified -r
```

#### Output

```text
.rw-r--r-- 9.0k rsc 10 Dec 21:00 big.txt
.rw-r--r--  480 rsc  5 Dec 21:00 medium.txt
.rw-r--r--    6 rsc  1 Dec 21:00 small.txt
```


**Puts recent edits on top.** `-s modified` alone is oldest first; `-r` reverses it. `date`, `time`, and `newest` alias the same field. See [manual](https://github.com/eza-community/eza/blob/main/man/eza.1.md#filtering-and-sorting-options).

### Largest first

<!-- {: .-snippet} -->

```bash
eza -l -s size -r
```

#### Output

```text
.rw-r--r-- 9.0k rsc 10 Dec 21:00 big.txt
.rw-r--r--  480 rsc  5 Dec 21:00 medium.txt
.rw-r--r--    6 rsc  1 Dec 21:00 small.txt
```

**Puts biggest files on top.** The size column reads largest-first; `--total-size` also ranks directories by their contents. See [manual](https://github.com/eza-community/eza/blob/main/man/eza.1.md#filtering-and-sorting-options).


### By extension or name

<!-- {: .-snippet} -->

```bash
eza -s extension
eza -s Name
```

**Groups similar files together.** Capital fields (`Name`, `Extension`) sort uppercase before lowercase; lowercase fields mix case. See [manual](https://github.com/eza-community/eza/blob/main/man/eza.1.md#filtering-and-sorting-options).

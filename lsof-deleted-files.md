---
title: How to find deleted files still open in lsof
link_title: lsof deleted files
subtitle: Space held by unlinked files
logo: { set: icon-park-outline, name: folder-open }
category: Shell
layout: snippet
parent: /lsof
description: 'Run `lsof +L1` to find deleted-but-open files; their disk space frees only when the holding process closes them.'
last_verified_with: "lsof 4.91."
created_at: 2026-12-17
updated: 2026-12-17
links:
  - title: lsof manual page
    url: https://man7.org/linux/man-pages/man8/lsof.8.html
  - title: lsof cheatsheet
    url: /lsof
---

## Deleted files
<!-- {: .-snippets} -->

### Deleted but still open
<!-- {: .-snippet} -->

```bash
lsof +L1
```
<!-- {: data-highlight="+L1"} -->

#### Output (simplified)

```text
COMMAND PID USER FD TYPE NLINK NAME
node 90 ana 5 REG 0 /tmp/x.log (deleted)
```

**Finds unfreeable space.** `NLINK` 0 means unlinked; the holder keeps the bytes until it closes the file. See [lsof(8)](https://man7.org/linux/man-pages/man8/lsof.8.html).

### In one process
<!-- {: .-snippet} -->

```bash
lsof -p 90 | grep deleted
```
<!-- {: data-highlight="-p 90"} -->

**Checks one process.** `(deleted)` in NAME marks files it opened before they were unlinked from the directory. See [lsof(8)](https://man7.org/linux/man-pages/man8/lsof.8.html).

### Free the space
<!-- {: .-snippet} -->

```bash
kill 90
```
<!-- {: data-highlight="kill 90"} -->

**Closes the holder's files.** Check the PID column first — the holder above is 90 — then `kill 90` sends TERM and releases the space. See [lsof(8)](https://man7.org/linux/man-pages/man8/lsof.8.html).

---
title: How to list open files with lsof
link_title: lsof open files
subtitle: Files open by process, path
logo: { set: icon-park-outline, name: folder-open }
category: Shell
layout: snippet
parent: /lsof
description: 'Use `lsof -p <pid>` for one process or `lsof -u <user>` for a user; both list files, sockets, and pipes.'
last_verified_with: "lsof 4.91."
created_at: 2026-12-17
updated: 2026-12-17
links:
  - title: lsof manual page
    url: https://man7.org/linux/man-pages/man8/lsof.8.html
  - title: lsof cheatsheet
    url: /lsof
---

## Open files
<!-- {: .-snippets} -->

### By process
<!-- {: .-snippet} -->

```bash
lsof -p 1234
```
<!-- {: data-highlight="-p 1234"} -->

**Lists one process's files.** Swap in any PID; `lsof -c python3` matches by command name instead. See [lsof(8)](https://man7.org/linux/man-pages/man8/lsof.8.html).

### By user
<!-- {: .-snippet} -->

```bash
lsof -u "$USER"
lsof -u ana
```
<!-- {: data-highlight="-u"} -->

**Lists everything a user holds.** Prefix with `^` to exclude instead: `lsof -u ^ana`. See [lsof(8)](https://man7.org/linux/man-pages/man8/lsof.8.html).

### By file
<!-- {: .-snippet} -->

```bash
lsof /tmp/app.log
```
<!-- {: data-highlight="lsof /tmp/app.log"} -->

#### Output (simplified)

```text
COMMAND PID USER FD TYPE NAME
python3 1299 rsc 4u REG /tmp/app.log
```

**Shows who holds a path.** Every process with that file open appears, whatever its working directory. See [lsof(8)](https://man7.org/linux/man-pages/man8/lsof.8.html).

### Process and user together
<!-- {: .-snippet} -->

```bash
lsof -a -c python3 -u "$USER"
```
<!-- {: data-highlight="-a"} -->

**Narrows to one combination.** `-a` ANDs selections; without it, either match passes and results balloon. See [lsof(8)](https://man7.org/linux/man-pages/man8/lsof.8.html).

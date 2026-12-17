---
title: How to find the process on a port with lsof
link_title: lsof process on a port
subtitle: PID using a given port
logo: { set: icon-park-outline, name: folder-open }
category: Shell
layout: snippet
parent: /lsof
description: 'Run `lsof -i :3000 -nP` to name the process using port 3000; add the terse flag when a script needs the PID alone.'
last_verified_with: "lsof 4.91."
created_at: 2026-12-17
updated: 2026-12-17
links:
  - title: lsof manual page
    url: https://man7.org/linux/man-pages/man8/lsof.8.html
  - title: lsof cheatsheet
    url: /lsof
---

## Process on a port
<!-- {: .-snippets} -->

### By port number
<!-- {: .-snippet} -->

```bash
lsof -i :3000 -nP
```
<!-- {: data-highlight="-i :3000"} -->

#### Output (simplified)

```text
COMMAND PID USER NAME
node 481 ana *:3000 (LISTEN)
```

**Names the port's holder.** `PID` and `USER` columns say who owns it and what to stop. See [lsof(8)](https://man7.org/linux/man-pages/man8/lsof.8.html).

### PID only
<!-- {: .-snippet} -->

```bash
lsof -t -i :3000
```
<!-- {: data-highlight="-t -i :3000"} -->

#### Output

```text
481
```

**Gets the PID alone.** `-t` prints terse output: one PID per line, ready for `kill` or `xargs`. See [lsof(8)](https://man7.org/linux/man-pages/man8/lsof.8.html).

### Stop the process
<!-- {: .-snippet} -->

#### Get the PID

```bash
pid=$(lsof -t -i :3000)
echo "$pid"
```
<!-- {: data-highlight="lsof -t -i :3000"} -->

#### Stop it

```bash
kill "$pid"
```
<!-- {: data-highlight="kill"} -->

**Stops that process.** `pid` holds the PID from `echo` above; if it printed several, pick one first instead of killing. `kill` sends TERM. See [lsof(8)](https://man7.org/linux/man-pages/man8/lsof.8.html).

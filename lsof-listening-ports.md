---
title: How to list listening ports with lsof
link_title: lsof listening ports
subtitle: TCP listeners with their PIDs
logo: { set: icon-park-outline, name: folder-open }
category: Shell
layout: snippet
parent: /lsof
description: 'Run `lsof -iTCP -sTCP:LISTEN -nP` to list TCP ports waiting for connections, with the PID and user holding each.'
last_verified_with: "lsof 4.91."
created_at: 2026-12-17
updated: 2026-12-17
links:
  - title: lsof manual page
    url: https://man7.org/linux/man-pages/man8/lsof.8.html
  - title: lsof cheatsheet
    url: /lsof
---

## Listening ports
<!-- {: .-snippets} -->

### All TCP listeners
<!-- {: .-snippet} -->

```bash
lsof -iTCP -sTCP:LISTEN -nP
```
<!-- {: data-highlight="-sTCP:LISTEN"} -->

#### Output (simplified)

```text
COMMAND PID USER TYPE NAME
sshd 71 root IPv4 *:22 (LISTEN)
```

**Lists every TCP listener.** `-sTCP:LISTEN` drops established and outbound sockets; `-nP` keeps numbers numeric. See [lsof(8)](https://man7.org/linux/man-pages/man8/lsof.8.html).

### UDP sockets
<!-- {: .-snippet} -->

```bash
lsof -iUDP -nP
```
<!-- {: data-highlight="-iUDP"} -->

**Lists every UDP endpoint.** UDP is connectionless, so there is no listening state to filter on. See [lsof(8)](https://man7.org/linux/man-pages/man8/lsof.8.html).

### One port only
<!-- {: .-snippet} -->

```bash
lsof -iTCP:3000 -sTCP:LISTEN -nP
```
<!-- {: data-highlight="-iTCP:3000"} -->

**Checks a single port.** Add `:port` after the protocol to restrict the listener list to that port. See [lsof(8)](https://man7.org/linux/man-pages/man8/lsof.8.html).

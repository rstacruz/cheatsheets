---
title: How to show interface statistics with netstat
link_title: Netstat interface statistics
subtitle: Packets and errors per interface
logo: { set: icon-park-outline, name: radar-two }
category: Networking
layout: snippet
parent: /netstat
description: "Run `netstat -i` to show per-interface packet counts and errors; add -e for extended counters and -s for protocol statistics."
last_verified_with: "net-tools 2.10."
created_at: 2026-12-17
updated: 2026-12-17
links:
  - title: netstat(8) manual
    url: https://man7.org/linux/man-pages/man8/netstat.8.html
---

## Interface statistics
<!-- {: .-snippets} -->

### Interface table
<!-- {: .-snippet} -->

```sh
netstat -i
```

```sh
# modern Linux (iproute2)
ip -s link
```
<!-- {: data-highlight="ip -s link"} -->

#### Output (simplified)

```text
Iface MTU RX-OK RX-ERR TX-OK TX-ERR
wlp0s20f3 1500 0 0 0 0
```
<!-- {: data-highlight="RX-OK; TX-OK"} -->

**Lists interfaces with counters.** RX/TX OK columns count packets; ERR and DRP flag loss worth investigating. See [netstat(8)](https://man7.org/linux/man-pages/man8/netstat.8.html).

### Extended counters
<!-- {: .-snippet} -->

```sh
netstat -ie
```

```sh
# modern Linux (iproute2)
ip -d link
```
<!-- {: data-highlight="ip -d link"} -->

**Extends the interface table.** `-e` adds addresses and detailed counters (the MAC address on Linux); repeat `-e` for maximum detail. See [netstat(8)](https://man7.org/linux/man-pages/man8/netstat.8.html).

### Protocol statistics
<!-- {: .-snippet} -->

```sh
netstat -s
```

```sh
# modern Linux (iproute2)
nstat
```
<!-- {: data-highlight="nstat"} -->

**Summarises all protocols.** `-s` prints kernel-wide TCP, UDP and IP counters; add `-t` or `-u` to narrow it. See [netstat(8)](https://man7.org/linux/man-pages/man8/netstat.8.html).

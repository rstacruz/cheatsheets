---
title: How to replace netstat with iproute2 on Linux
link_title: Replace netstat with iproute2
subtitle: iproute2 commands for common views
logo: { set: icon-park-outline, name: radar-two }
category: Networking
layout: snippet
parent: /netstat
description: "Use `ss -tlnp` instead of `netstat -tlnp` on Linux: ss ships with iproute2, reads the kernel directly, and needs no net-tools package."
last_verified_with: "net-tools 2.10, iproute2 7.3.0."
created_at: 2026-12-17
updated: 2026-12-17
links:
  - title: netstat(8) manual
    url: https://man7.org/linux/man-pages/man8/netstat.8.html
  - title: ss(8) manual
    url: https://man7.org/linux/man-pages/man8/ss.8.html
---

## Replacements
<!-- {: .-snippets} -->

### Listening ports
<!-- {: .-snippet} -->

```sh
sudo ss -tlnp
```
<!-- {: data-highlight="-tlnp"} -->

#### Output (simplified)

```text
LISTEN 0.0.0.0:443 users:(("node",pid=42))
```
<!-- {: data-highlight='users:(("node",pid=42))'} -->

**Lists listeners with processes.** `ss` shows the same sockets, including PID and program under sudo, without the net-tools package. See [ss(8)](https://man7.org/linux/man-pages/man8/ss.8.html).

### Routing table
<!-- {: .-snippet} -->

```sh
ip route
```
<!-- {: data-highlight="ip route"} -->

**Prints the routing table.** `ip route` is the maintained replacement for `netstat -rn`, with numeric destinations by default. See [ip-route(8)](https://man7.org/linux/man-pages/man8/ip-route.8.html).

### Interface statistics
<!-- {: .-snippet} -->

```sh
ip -s link
```
<!-- {: data-highlight="-s"} -->

**Shows interface counters.** `-s` adds RX/TX packet and error counters to each interface. See [ip-link(8)](https://man7.org/linux/man-pages/man8/ip-link.8.html).

### Multicast groups
<!-- {: .-snippet} -->

```sh
ip maddr
```
<!-- {: data-highlight="ip maddr"} -->

**Lists multicast memberships.** `ip maddr` replaces `netstat -g`, showing groups per interface. See [ip(8)](https://man7.org/linux/man-pages/man8/ip.8.html).

### Protocol statistics
<!-- {: .-snippet} -->

```sh
nstat
```
<!-- {: data-highlight="nstat"} -->

**Prints protocol statistics.** `nstat` shows the kernel counters behind `netstat -s`; `ss -s` only counts sockets. See [nstat(8)](https://man7.org/linux/man-pages/man8/nstat.8.html).

---
title: How to show the routing table with netstat
link_title: Netstat routing table
subtitle: IPv4 and IPv6 kernel routes
logo: { set: icon-park-outline, name: radar-two }
category: Networking
layout: snippet
parent: /netstat
description: "Run `netstat -rn` to print the IPv4 routing table with numeric destinations; use `netstat -6rn` on Linux for the IPv6 table."
last_verified_with: "net-tools 2.10."
created_at: 2026-12-17
updated: 2026-12-17
links:
  - title: netstat(8) manual
    url: https://man7.org/linux/man-pages/man8/netstat.8.html
  - title: FreeBSD netstat(8)
    url: https://www.freebsd.org/cgi/man.cgi?query=netstat&sektion=8
---

## Routing table
<!-- {: .-snippets} -->

### IPv4 routes
<!-- {: .-snippet} -->

```sh
netstat -rn
```
<!-- {: data-highlight="-rn"} -->

**Prints the IPv4 routing table.** `-n` skips DNS lookups. `U` marks a direct route and `G` a route via a gateway. See [netstat(8)](https://man7.org/linux/man-pages/man8/netstat.8.html).

### IPv6 routes
<!-- {: .-snippet} -->

```sh
netstat -6rn
netstat -f inet6 -r
```
<!-- {: data-highlight="-6rn; -f inet6"} -->

**Prints the IPv6 routing table.** Linux and FreeBSD use `-6`; macOS selects the family with `-f inet6`. See [FreeBSD netstat(8)](https://www.freebsd.org/cgi/man.cgi?query=netstat&sektion=8).

### Resolved names
<!-- {: .-snippet} -->

```sh
netstat -r
```
<!-- {: data-highlight="-r"} -->

**Resolves host and service names.** Without `-n`, netstat looks names up, which is slower but readable on a trusted LAN. See [netstat(8)](https://man7.org/linux/man-pages/man8/netstat.8.html).

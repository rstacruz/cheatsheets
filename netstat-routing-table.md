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

```sh
# modern Linux (iproute2)
ip route
```
<!-- {: data-highlight="ip route"} -->

#### Output (simplified)

```text
Destination Gateway Flags Iface
0.0.0.0 192.168.1.1 UG wlp0s20f3
192.168.1.0 0.0.0.0 U wlp0s20f3
```
<!-- {: data-highlight="UG"} -->

**Prints the IPv4 routing table.** `-n` skips name lookups. `U` marks a direct route and `G` a route via a gateway. See [netstat(8)](https://man7.org/linux/man-pages/man8/netstat.8.html).

### IPv6 routes
<!-- {: .-snippet} -->

```sh
netstat -6rn
netstat -f inet6 -r
```

```sh
# modern Linux (iproute2)
ip -6 route
```
<!-- {: data-highlight="ip -6 route"} -->

**Prints the IPv6 routing table.** Linux and FreeBSD use `-6`; macOS selects the family with `-f inet6`. See [FreeBSD netstat(8)](https://www.freebsd.org/cgi/man.cgi?query=netstat&sektion=8).

### Resolved names
<!-- {: .-snippet} -->

```sh
netstat -r
```

**Resolves host and service names.** Without `-n`, netstat resolves names, which is slower but easier to read. See [netstat(8)](https://man7.org/linux/man-pages/man8/netstat.8.html).

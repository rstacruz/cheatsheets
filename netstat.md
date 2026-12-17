---
title: Netstat
subtitle: Shows network connections and statistics
logo: { set: icon-park-outline, name: radar-two }
category: Networking
created_at: 2026-12-17
updated: 2026-12-17
last_verified_at: 2026-12-17
last_verified_with: "net-tools 2.10, iproute2 7.3.0."
tier: t3
fragments:
  - "netstat -tan"
  - "netstat -tln"
  - "-tulnp"
  - "-rn"
  - "-i"
  - "-ie"
  - "-s"
  - "-st"
  - "LISTEN"
  - "-c"
  - "-x"
  - "-g"
  - "-4 / -6"
  - "ss -tlnp"
intro: |
  [netstat](https://man7.org/linux/man-pages/man8/netstat.8.html) prints network connections, routing tables, and interface statistics. On Linux, `ss` supersedes it.
links:
  - title: netstat(8) manual
    url: https://man7.org/linux/man-pages/man8/netstat.8.html
  - title: FreeBSD netstat(8)
    url: https://www.freebsd.org/cgi/man.cgi?query=netstat&sektion=8
  - title: ss(8) manual
    url: https://man7.org/linux/man-pages/man8/ss.8.html
---

## Daily use
<!-- {: .-three-column} -->

### Listening ports
<!-- {: .-prime} -->

```sh
# legacy Linux (netstat)
netstat -tln   # tcp only
netstat -tuln  # tcp + udp
```
<!-- {: data-highlight="-tln; -tuln"} -->

```sh
# modern Linux (iproute2)
ss -tlnp
```
<!-- {: data-highlight="ss -tlnp"} -->

#### Output (simplified)

```text
Proto Local Foreign State
tcp 0.0.0.0:18080 0.0.0.0:* LISTEN
```
<!-- {: data-highlight="LISTEN; 18080"} -->

Rows with State `LISTEN` accept connections. `-n` skips name lookups. On Linux, add `-p` under `sudo` to name the owning process.

See: [netstat(8)](https://man7.org/linux/man-pages/man8/netstat.8.html)

### All connections

```sh
# TCP, listening included (netstat)
netstat -tan
```
<!-- {: data-highlight="-tan"} -->

```sh
# UDP, listening included (netstat)
netstat -uan
```
<!-- {: data-highlight="-uan"} -->

```sh
# filter to ESTABLISHED only (netstat)
netstat -a | grep ESTABLISHED
```
<!-- {: data-highlight="-a"} -->

```sh
# modern Linux (iproute2)
ss -an
```
<!-- {: data-highlight="ss -an"} -->

`-a` adds listening sockets to the connected ones. Filter on `State` (`ESTABLISHED`, `TIME_WAIT`, `LISTEN`) to isolate one kind.

See: [netstat(8)](https://man7.org/linux/man-pages/man8/netstat.8.html)

### Continuous view

```sh
netstat -c -tln
```
<!-- {: data-highlight="-c"} -->

`-c` reprints the table every second; stop it with Ctrl+C. Works with any view, such as `-i` or `-r`.

See: [netstat(8)](https://man7.org/linux/man-pages/man8/netstat.8.html)

## Routing, interfaces, stats
<!-- {: .-three-column} -->

### Routing table

```sh
# legacy Linux (netstat)
netstat -rn
netstat -r
```
<!-- {: data-highlight="-rn; -r"} -->

```sh
# modern Linux (iproute2)
ip route
```
<!-- {: data-highlight="ip route"} -->

`-n` skips name lookups so the table prints instantly. `U` is a direct route; `G` goes through a gateway.

See: [netstat(8)](https://man7.org/linux/man-pages/man8/netstat.8.html)

### Interface statistics

```sh
# legacy Linux (netstat)
netstat -i
netstat -ie
```
<!-- {: data-highlight="-i; -ie"} -->

```sh
# modern Linux (iproute2)
ip -s link
```
<!-- {: data-highlight="-s link"} -->

RX/TX ERR and DRP counters flag loss per interface. `-e` extends the table (on Linux, twice for maximum detail).

See: [netstat(8)](https://man7.org/linux/man-pages/man8/netstat.8.html)

### Protocol statistics

```sh
# legacy Linux (netstat)
netstat -s
netstat -st
netstat -su
```
<!-- {: data-highlight="-s; -st; -su"} -->

```sh
# modern Linux (iproute2)
nstat
```
<!-- {: data-highlight="nstat"} -->

Kernel-wide counters: retransmissions, dropped packets, failed connections. Narrow to one protocol with `-t` or `-u`.

See: [netstat(8)](https://man7.org/linux/man-pages/man8/netstat.8.html)

## Linux replacements and helpers

### Use iproute2 instead

| netstat | Replacement |
| --- | --- |
| `netstat -tlnp` | `ss -tlnp` |
| `netstat -rn` | `ip route` |
| `netstat -i` | `ip -s link` |
| `netstat -g` | `ip maddr` |
| `netstat -s` | `nstat` |

The Linux man page calls netstat 'mostly obsolete': net-tools is unmaintained and often absent. BSD and macOS still ship netstat.

See: [ss(8)](https://man7.org/linux/man-pages/man8/ss.8.html)

### Multicast groups

```sh
# legacy Linux (netstat)
netstat -g
```

```sh
# modern Linux (iproute2)
ip maddr
```
<!-- {: data-highlight="ip maddr"} -->

`netstat -g` is mostly obsolete on Linux (the man page says so): `ip maddr` replaces it. BSD and macOS keep `netstat -g`.

See: [ip(8)](https://man7.org/linux/man-pages/man8/ip.8.html)

### Owning process

```sh
# legacy Linux (netstat)
sudo netstat -tlnp
```
<!-- {: data-highlight="-tlnp"} -->

```sh
# any platform
sudo lsof -nP -iTCP -sTCP:LISTEN
```
<!-- {: data-highlight="lsof"} -->

`lsof -i` lists sockets by process on any platform.

See: [lsof(8)](https://man7.org/linux/man-pages/man8/lsof.8.html)

### Test a port

```sh
nc -vz example.com 443
```
<!-- {: data-highlight="-vz"} -->

`nc -vz` probes one host and port without opening shell input.

See: [nc(1)](https://man.openbsd.org/nc.1)

## Options

### Socket flags

| Flag | Description |
| --- | --- |
| `-a` | All sockets, including listening |
| `-l` | Listening sockets only |
| `-n` | Numeric addresses and ports |
| `-t` | TCP sockets |
| `-u` | UDP sockets |
| `-x` | Unix-domain sockets (Linux) |
| `-p` | Owning process (Linux) |

Flags stack freely: `netstat -tulnp` combines this group on Linux.

See: [netstat(8)](https://man7.org/linux/man-pages/man8/netstat.8.html)

### View flags

| Flag | Description |
| --- | --- |
| `-r` | Routing table |
| `-i` | Interface statistics |
| `-s` | Protocol statistics |
| `-g` | Multicast group memberships |
| --- | --- |
| `-c` | Repeat every second (Linux) |
| `-e` | Extended information (Linux) |
| `-o` | TCP timers (Linux) |
| `-4`, `-6` | IPv4 or IPv6 only |
| `-f` | Address family (BSD/macOS) |
| `-v` | Verbose output |

See: [netstat(8)](https://man7.org/linux/man-pages/man8/netstat.8.html), [FreeBSD netstat(8)](https://www.freebsd.org/cgi/man.cgi?query=netstat&sektion=8)

### Address families and Unix sockets

```sh
netstat -4 -tln
netstat -6 -tln
netstat -x
```
<!-- {: data-highlight="-4; -6; -x"} -->

Default shows all configured families. macOS selects IPv6 with `-f inet6`; Linux and FreeBSD accept `-6` as shorthand.

See: [netstat(8)](https://man7.org/linux/man-pages/man8/netstat.8.html)


---
title: How to list listening ports with netstat
link_title: Netstat listening ports
subtitle: TCP, UDP and Unix listeners
logo: { set: icon-park-outline, name: radar-two }
category: Networking
layout: snippet
parent: /netstat
description: "Run `netstat -tln` to list TCP listening ports numerically; add -u for UDP and -p under sudo to name the owning process."
last_verified_with: "net-tools 2.10."
created_at: 2026-12-17
updated: 2026-12-17
links:
  - title: netstat(8) manual
    url: https://man7.org/linux/man-pages/man8/netstat.8.html
---

## Listening ports
<!-- {: .-snippets} -->

### TCP ports
<!-- {: .-snippet} -->

```sh
netstat -tln  # tcp only
```

```sh
# modern Linux (iproute2)
ss -tln
```
<!-- {: data-highlight="ss -tln"} -->

#### Output (simplified)

```text
Proto Local Foreign State
tcp 0.0.0.0:18080 0.0.0.0:* LISTEN
```
<!-- {: data-highlight="LISTEN; 18080"} -->

**Lists TCP listening sockets.** `-n` skips name lookups, keeping addresses and ports numeric. See [netstat(8)](https://man7.org/linux/man-pages/man8/netstat.8.html).

### UDP and Unix ports
<!-- {: .-snippet} -->

```sh
netstat -uln
netstat -xl
```

```sh
# modern Linux (iproute2)
ss -uln
ss -xl
```
<!-- {: data-highlight="ss -uln; ss -xl"} -->

**Covers UDP and Unix sockets.** `-u` swaps TCP for UDP; `-xl` adds listening Unix-domain sockets. See [netstat(8)](https://man7.org/linux/man-pages/man8/netstat.8.html).

### Owning process
<!-- {: .-snippet} -->

```sh
sudo netstat -tlnp
```

```sh
# modern Linux (iproute2)
sudo ss -tlnp
```
<!-- {: data-highlight="sudo ss -tlnp"} -->

**Adds the owning process.** `-p` appends PID and program on Linux; `sudo` reveals processes owned by other users. See [netstat(8)](https://man7.org/linux/man-pages/man8/netstat.8.html).

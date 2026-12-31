---
title: How to listen on a port with nc
link_title: nc listen on port
subtitle: Accept connections on a port
logo: { set: icon-park-outline, name: network-tree }
category: Networking
layout: snippet
parent: /nc
description: "Run `nc -lv port` to listen on a port: what a client sends prints on the listener, and typed input goes back."
last_verified_with: "OpenBSD nc (LibreSSL 4.4.1)."
created_at: 2026-12-17
updated: 2026-12-17
links:
  - title: nc man page
    url: https://man.openbsd.org/nc.1
---

## Listening
<!-- {: .-snippets} -->

### Listen on a port
<!-- {: .-snippet} -->

```bash
nc -lv 1234
```
<!-- {: data-highlight="-lv"} -->

#### Output

```text
Listening on 0.0.0.0 1234
```

**Listens for one connection.** Everything the client sends prints here, and anything you type goes back to the client. See [nc](https://man.openbsd.org/nc.1).

### Keep listening
<!-- {: .-snippet} -->

```bash
nc -lkv 1234
```
<!-- {: data-highlight="-lkv"} -->

**Stays up after disconnects.** Without `-k` the first connection ends the listener; with it, the port stays bound for the next client. See [nc](https://man.openbsd.org/nc.1).

### Listen over UDP
<!-- {: .-snippet} -->

```bash
nc -lukv 1234
```
<!-- {: data-highlight="-lukv"} -->

**Listens for datagrams.** `-k` leaves the socket unconnected, so packets from any sender print as they arrive. See [nc](https://man.openbsd.org/nc.1).

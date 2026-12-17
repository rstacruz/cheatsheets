---
title: How to test a port with nc
link_title: nc test port
subtitle: Check a port is open
logo: { set: icon-park-outline, name: network-tree }
category: Networking
layout: snippet
parent: /nc
description: "Run `nc -zv -w 2 host port` to test a port: exit 0 means it accepted a connection, 1 means closed or filtered."
last_verified_with: "OpenBSD nc (LibreSSL 4.4.1)."
created_at: 2026-12-17
updated: 2026-12-17
links:
  - title: nc man page
    url: https://man.openbsd.org/nc.1
---

## Port tests
<!-- {: .-snippets} -->

### Test a TCP port
<!-- {: .-snippet} -->

```bash
nc -zv -w 2 example.com 443
```
<!-- {: data-highlight="-zv"} -->

**Tests a TCP port.** `-z` sends nothing and `-v` reports the outcome instead of silence. See [nc](https://man.openbsd.org/nc.1).

### Branch on the exit status
<!-- {: .-snippet} -->

```bash
nc -zw 2 example.com 443 \
  && echo open || echo closed
```

**Branches on the result.** Exit 0 means a connection succeeded; refusals and timeouts exit 1, so scripts can gate on it. See [nc](https://man.openbsd.org/nc.1).

### Test a UDP port
<!-- {: .-snippet} -->

#### Listener

```bash
nc -luk 1234
```

#### Sender

```bash
printf 'hello\n' | nc -u -w 2 example.com 1234
```
<!-- {: data-highlight="-u"} -->

**Sends a UDP packet.** A reply is the signal: UDP has no handshake, so `-zv` alone cannot prove a remote listener exists. See [nc](https://man.openbsd.org/nc.1).

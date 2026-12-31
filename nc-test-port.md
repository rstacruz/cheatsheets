---
title: How to test a port with nc
link_title: nc test port
subtitle: Check a port is open
logo: { set: icon-park-outline, name: network-tree }
category: Networking
layout: snippet
parent: /nc
description: "Run `nc -zv -w 2 host port` to test a port: exit 0 means it accepted a connection, 1 means refused or timed out."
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
nc -zv -w 2 host 22
```
<!-- {: data-highlight="-zv"} -->

#### Output

```text
Connection to host 22 port [tcp/ssh] succeeded!
```

**`-z` probes without sending.** `-v` reports the outcome instead of silence. See [nc](https://man.openbsd.org/nc.1).

### Branch on the exit status
<!-- {: .-snippet} -->

```bash
nc -zw 2 example.com 443 \
  && echo open || echo closed
```

**Gate scripts on exit 0.** Exit 0 means a connection succeeded; refusals and timeouts exit 1. See [nc](https://man.openbsd.org/nc.1).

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

**Start the listener, then send.** A reply is the signal: UDP has no handshake, so `-zv` alone cannot prove a remote listener exists. See [nc](https://man.openbsd.org/nc.1).

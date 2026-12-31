---
title: How to transfer a file with nc
link_title: nc transfer file
subtitle: Send a file over TCP
logo: { set: icon-park-outline, name: network-tree }
category: Networking
layout: snippet
parent: /nc
description: "Start `nc -l port > file.out` on the receiver, then run `nc -N host port < file.in` on the sender to transfer it."
last_verified_with: "OpenBSD nc (LibreSSL 4.4.1)."
created_at: 2026-12-17
updated: 2026-12-17
links:
  - title: nc man page
    url: https://man.openbsd.org/nc.1
---

## File transfers
<!-- {: .-snippets} -->

### Receive a file
<!-- {: .-snippet} -->

```bash
nc -l 1234 > file.out
```
<!-- {: data-highlight="-l 1234"} -->

**Receives into a file.** Start this first and wait; the connection ends when the sender closes its socket. See [nc](https://man.openbsd.org/nc.1).

### Send a file
<!-- {: .-snippet} -->

```bash
nc -N example.com 1234 < file.in
```
<!-- {: data-highlight="-N"} -->

**Half-close marks the end.** `-N` half-closes at end of file, which tells the receiver that the transfer is complete. See [nc](https://man.openbsd.org/nc.1).

### Transfer a directory
<!-- {: .-snippet} -->

#### Receiver

```bash
nc -l 1234 | tar -xvf -
```

#### Sender

```bash
tar -cf - mydir | nc -N example.com 1234
```
<!-- {: data-highlight="tar -cf -"} -->

**Streams a directory.** Run the receiver first; `tar` writes the archive straight to the socket, so no temporary file is created on either side. See [nc](https://man.openbsd.org/nc.1).

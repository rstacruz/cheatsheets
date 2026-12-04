---
title: How to show an SSH key fingerprint
link_title: Show SSH fingerprint
subtitle: Key fingerprint lookup
logo: { set: icon-park-outline, name: key }
category: Networking
layout: snippet
parent: /ssh-keygen
description: 'Run `ssh-keygen -lf ~/.ssh/id_ed25519.pub` to print the SHA256 fingerprint, bit length, comment, and algorithm.'
last_verified_with: "OpenSSH 10.6p2."
created_at: 2026-12-04
updated: 2026-12-04
links:
  - title: ssh-keygen(1)
    url: https://man.openbsd.org/ssh-keygen.1
  - title: ssh-keyscan(1)
    url: https://man.openbsd.org/ssh-keyscan.1
  - title: SSH keygen cheatsheet
    url: /ssh-keygen
---

## Show a fingerprint
<!-- {: .-snippets} -->

### Fingerprint a public key
<!-- {: .-snippet} -->

```sh
ssh-keygen -lf ~/.ssh/id_ed25519.pub
```
<!-- {: data-highlight="-lf"} -->

**Prints the fingerprint.** `-l` shows the bit length, SHA256 digest, comment, and algorithm. See [ssh-keygen(1)](https://man.openbsd.org/ssh-keygen.1).

### Print MD5 instead
<!-- {: .-snippet} -->

```sh
ssh-keygen -l -E md5 \
  -f ~/.ssh/id_ed25519.pub
```
<!-- {: data-highlight="-E md5"} -->

**Uses the older digest.** `-E md5` prints colon-separated bytes; SHA256 is the default. See [ssh-keygen(1)](https://man.openbsd.org/ssh-keygen.1).

### Check a remote host
<!-- {: .-snippet} -->

```sh
ssh-keyscan github.com | ssh-keygen -lf -
```
<!-- {: data-highlight="ssh-keyscan"} -->

**Checks a remote key.** Compare its fingerprint with the host's published value before accepting it. See [ssh-keyscan(1)](https://man.openbsd.org/ssh-keyscan.1).

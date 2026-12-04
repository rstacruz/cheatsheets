---
title: How to generate a 4096-bit RSA SSH key
link_title: Generate RSA SSH key
subtitle: RSA key generation
logo: { set: icon-park-outline, name: key }
category: Networking
layout: snippet
parent: /ssh-keygen
description: 'Run `ssh-keygen -t rsa -b 4096` to create a 4096-bit RSA key pair for hosts that need RSA.'
last_verified_with: "OpenSSH 10.6p2."
created_at: 2026-12-04
updated: 2026-12-04
links:
  - title: ssh-keygen(1)
    url: https://man.openbsd.org/ssh-keygen.1
  - title: SSH keygen cheatsheet
    url: /ssh-keygen
---

## Generate an RSA key
<!-- {: .-snippets} -->

### Create a 4096-bit key
<!-- {: .-snippet} -->

```sh
ssh-keygen -t rsa -b 4096
```
<!-- {: data-highlight="-t rsa -b 4096"} -->

**Creates an RSA key pair.** RSA defaults to 3072 bits; `-b 4096` selects the larger size. See [ssh-keygen(1)](https://man.openbsd.org/ssh-keygen.1).

### Add a comment
<!-- {: .-snippet} -->

```sh
ssh-keygen -t rsa -b 4096 \
  -C "legacy@host"
```
<!-- {: data-highlight='-C "legacy@host"'} -->

**Labels the public key.** The comment appears in `.pub` files and in `-l` output. See [ssh-keygen(1)](https://man.openbsd.org/ssh-keygen.1).

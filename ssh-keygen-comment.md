---
title: How to change an SSH key comment
link_title: Change SSH key comment
subtitle: Key comment changes
logo: { set: icon-park-outline, name: key }
category: Networking
layout: snippet
parent: /ssh-keygen
description: 'Run `ssh-keygen -c -C "new label" -f ~/.ssh/id_ed25519` to change a key comment without changing the key.'
last_verified_with: "OpenSSH 10.6p2."
created_at: 2026-12-04
updated: 2026-12-04
links:
  - title: ssh-keygen(1)
    url: https://man.openbsd.org/ssh-keygen.1
  - title: SSH keygen cheatsheet
    url: /ssh-keygen
---

## Change a comment
<!-- {: .-snippets} -->

### Change an existing comment
<!-- {: .-snippet} -->

```sh
ssh-keygen -c -C "work laptop" \
  -f ~/.ssh/id_ed25519
```
<!-- {: data-highlight="-c"} -->

**Relabels the key.** The comment appears in `.pub` files and agent lists; it is not authentication data. See [ssh-keygen(1)](https://man.openbsd.org/ssh-keygen.1).

### Set a comment at creation
<!-- {: .-snippet} -->

```sh
ssh-keygen -t ed25519 \
  -C "work laptop"
```
<!-- {: data-highlight='-C "work laptop"'} -->

**Adds a label up front.** `-C` stores the comment in the public key. See [ssh-keygen(1)](https://man.openbsd.org/ssh-keygen.1).

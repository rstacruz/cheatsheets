---
title: How to generate an Ed25519 SSH key
link_title: Generate SSH key
subtitle: Key pair creation
logo: { set: icon-park-outline, name: key }
category: Networking
layout: snippet
parent: /ssh-keygen
description: 'Run `ssh-keygen -t ed25519 -C "me@example.com"` to create an Ed25519 key pair with a comment.'
last_verified_with: "OpenSSH 10.6p2."
created_at: 2026-12-04
updated: 2026-12-04
links:
  - title: ssh-keygen(1)
    url: https://man.openbsd.org/ssh-keygen.1
  - title: SSH keygen cheatsheet
    url: /ssh-keygen
---

## Generate a key
<!-- {: .-snippets} -->

### Create a key pair
<!-- {: .-snippet} -->

```sh
ssh-keygen -t ed25519 -C "me@example.com"
```
<!-- {: data-highlight="ssh-keygen"} -->

**Creates a key pair.** Writes `id_ed25519` and `.pub` in `~/.ssh` and prompts for a passphrase. See [ssh-keygen(1)](https://man.openbsd.org/ssh-keygen.1).

### Choose a filename
<!-- {: .-snippet} -->

```sh
ssh-keygen -t ed25519 \
  -f ~/.ssh/id_work \
  -C "work laptop"
```
<!-- {: data-highlight="-f ~/.ssh/id_work"} -->

**Names both files.** The `.pub` file sits next to the private key. See [ssh-keygen(1)](https://man.openbsd.org/ssh-keygen.1).

### Skip the prompts
<!-- {: .-snippet} -->

```sh
ssh-keygen -t ed25519 \
  -f ~/.ssh/id_deploy \
  -N '' -C "ci"
```
<!-- {: data-highlight="-N ''"} -->

**Skips prompts.** `-f` names the file and `-N ''` sets an empty passphrase; protect the private key elsewhere. See [ssh-keygen(1)](https://man.openbsd.org/ssh-keygen.1).

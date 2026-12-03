---
title: How to change an SSH key passphrase
link_title: Change SSH passphrase
subtitle: Key passphrase changes
logo: { set: icon-park-outline, name: key }
category: Networking
layout: snippet
parent: /ssh-keygen
description: 'Run `ssh-keygen -p -f ~/.ssh/id_ed25519` to re-encrypt a private key with a new passphrase.'
last_verified_with: "OpenSSH 10.6p2."
created_at: 2026-12-04
updated: 2026-12-04
links:
  - title: ssh-keygen(1)
    url: https://man.openbsd.org/ssh-keygen.1
  - title: SSH keygen cheatsheet
    url: /ssh-keygen
---

## Change a passphrase
<!-- {: .-snippets} -->

### Change interactively
<!-- {: .-snippet} -->

```sh
ssh-keygen -p -f ~/.ssh/id_ed25519
```
<!-- {: data-highlight="-p"} -->

**Re-encrypts the key.** The command asks for the old passphrase and the new one. See [ssh-keygen(1)](https://man.openbsd.org/ssh-keygen.1).

### Remove a passphrase
<!-- {: .-snippet} -->

```sh
ssh-keygen -p -P oldpass \
  -N '' -f ~/.ssh/id_ed25519
```
<!-- {: data-highlight="-N ''"} -->

**Sets an empty passphrase.** `-P` supplies the current one, and the key is rewritten in place. See [ssh-keygen(1)](https://man.openbsd.org/ssh-keygen.1).

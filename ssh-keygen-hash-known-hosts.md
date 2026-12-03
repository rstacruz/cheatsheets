---
title: How to hash known_hosts
link_title: Hash known_hosts
subtitle: known_hosts privacy
logo: { set: icon-park-outline, name: key }
category: Networking
layout: snippet
parent: /ssh-keygen
description: 'Run `ssh-keygen -H -f ~/.ssh/known_hosts` to replace hostnames with hashes while keeping the same host keys.'
last_verified_with: "OpenSSH 10.6p2."
created_at: 2026-12-04
updated: 2026-12-04
links:
  - title: ssh-keygen(1)
    url: https://man.openbsd.org/ssh-keygen.1
  - title: SSH keygen cheatsheet
    url: /ssh-keygen
---

## Hash known_hosts
<!-- {: .-snippets} -->

### Hash hostnames
<!-- {: .-snippet} -->

```sh
ssh-keygen -H -f ~/.ssh/known_hosts
```
<!-- {: data-highlight="-H"} -->

**Hides hostnames and addresses.** Host lookups still work, and `-F` finds entries by host. Delete the `.old` copy to remove plaintext names. See [ssh-keygen(1)](https://man.openbsd.org/ssh-keygen.1).

### Hash another file
<!-- {: .-snippet} -->

```sh
ssh-keygen -H -f ~/.ssh/known_hosts.alt
```
<!-- {: data-highlight="-f ~/.ssh/known_hosts.alt"} -->

**Targets an existing file.** The file must already exist; `-f` hashes it instead of the default. See [ssh-keygen(1)](https://man.openbsd.org/ssh-keygen.1).

---
title: How to remove a host from known_hosts
link_title: Remove known_hosts entry
subtitle: Stale host key cleanup
logo: { set: icon-park-outline, name: key }
category: Networking
layout: snippet
parent: /ssh-keygen
description: 'Run `ssh-keygen -R github.com` to delete stale host keys from `known_hosts` and keep a `.old` backup.'
last_verified_with: "OpenSSH 10.6p2."
created_at: 2026-12-04
updated: 2026-12-04
links:
  - title: ssh-keygen(1)
    url: https://man.openbsd.org/ssh-keygen.1
  - title: SSH keygen cheatsheet
    url: /ssh-keygen
---

## Remove a host key
<!-- {: .-snippets} -->

### Remove a host
<!-- {: .-snippet} -->

```sh
ssh-keygen -R github.com
```
<!-- {: data-highlight="-R"} -->

**Removes stale keys.** The old file is kept as `.old`; verify the new fingerprint when reconnecting. See [ssh-keygen(1)](https://man.openbsd.org/ssh-keygen.1).

### Remove a host on another port
<!-- {: .-snippet} -->

```sh
ssh-keygen -R '[host]:2222' \
  -f ~/.ssh/known_hosts
```
<!-- {: data-highlight="-R '[host]:2222'"} -->

**Targets one port.** Bracket the host and append its port for non-default SSH ports. See [ssh-keygen(1)](https://man.openbsd.org/ssh-keygen.1).

---
title: How to find a host in known_hosts
link_title: Find known_hosts entry
subtitle: Host key lookup
logo: { set: icon-park-outline, name: key }
category: Networking
layout: snippet
parent: /ssh-keygen
description: 'Run `ssh-keygen -F github.com` to find host key entries and their line numbers in `known_hosts`.'
last_verified_with: "OpenSSH 10.6p2."
created_at: 2026-12-04
updated: 2026-12-04
links:
  - title: ssh-keygen(1)
    url: https://man.openbsd.org/ssh-keygen.1
  - title: SSH keygen cheatsheet
    url: /ssh-keygen
---

## Find a host key
<!-- {: .-snippets} -->

### Find a host
<!-- {: .-snippet} -->

```sh
ssh-keygen -F github.com
```
<!-- {: data-highlight="-F"} -->

**Prints matching entries.** The output shows each matching line and its number in `known_hosts`. See [ssh-keygen(1)](https://man.openbsd.org/ssh-keygen.1).

### Search another file
<!-- {: .-snippet} -->

```sh
ssh-keygen -F github.com \
  -f ~/.ssh/known_hosts.alt
```
<!-- {: data-highlight="-f ~/.ssh/known_hosts.alt"} -->

**Uses a chosen file.** `-f` overrides the default `~/.ssh/known_hosts`. See [ssh-keygen(1)](https://man.openbsd.org/ssh-keygen.1).

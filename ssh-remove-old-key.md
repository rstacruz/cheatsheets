---
title: How to remove an old SSH key from the agent
link_title: Remove old SSH key
subtitle: SSH key retirement
logo: { set: icon-park-outline, name: key }
category: Networking
layout: snippet
parent: /post-quantum-ssh
description: 'Run `ssh-add -d ~/.ssh/id_ed25519.pub` to stop offering an old SSH key once its replacement is registered.'
last_verified_with: "OpenSSH 10.6p2."
created_at: 2026-12-05
updated: 2026-12-05
links:
  - title: Key upgrade guide
    url: https://sethmlarson.dev/how-to-find-and-upgrade-256-bit-curve-keys
  - title: Post-quantum SSH keys cheatsheet
    url: /post-quantum-ssh
---

## Rotate keys
<!-- {: .-snippets} -->

### Remove the key
<!-- {: .-snippet} -->

```sh
ssh-add -d ~/.ssh/id_ed25519.pub
```
<!-- {: data-highlight="ssh-add -d"} -->

**Drops the old key.** Unregister it from services first, then delete the local files. See [ssh-add(1)](https://man.openbsd.org/ssh-add.1).

### List remaining keys
<!-- {: .-snippet} -->

```sh
ssh-add -l
```
<!-- {: data-highlight="-l"} -->

**Shows what the agent offers.** Each line carries a fingerprint, comment, and key type. See [ssh-add(1)](https://man.openbsd.org/ssh-add.1).

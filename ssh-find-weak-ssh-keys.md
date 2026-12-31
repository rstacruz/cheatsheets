---
title: How to find weak SSH keys in your agent
link_title: Find weak SSH keys
subtitle: SSH agent key audit
logo: { set: icon-park-outline, name: key }
category: Networking
layout: snippet
parent: /post-quantum-ssh
description: 'Run `ssh-add -L | grep -E "^[^ ]*(nistp256|25519)" | grep -vE "^[^ ]*ml-?dsa"` to list P-256 and Ed25519 keys loaded in the SSH agent.'
last_verified_with: "OpenSSH 10.6p2."
created_at: 2026-12-05
updated: 2026-12-05
links:
  - title: Key upgrade guide
    url: https://sethmlarson.dev/how-to-find-and-upgrade-256-bit-curve-keys
  - title: Post-quantum SSH keys cheatsheet
    url: /post-quantum-ssh
---

## Find keys
<!-- {: .-snippets} -->

### List weak keys
<!-- {: .-snippet} -->

```sh
ssh-add -L | grep -E '^[^ ]*(nistp256|25519)' \
  | grep -vE '^[^ ]*ml-?dsa'
```
<!-- {: data-highlight="nistp256|25519"} -->

**Filters the agent's keys.** ML-DSA hybrids also match `25519`, so the second grep drops them. See [ssh-add(1)](https://man.openbsd.org/ssh-add.1).

### Show fingerprints
<!-- {: .-snippet} -->

```sh
ssh-add -l
```
<!-- {: data-highlight="-l"} -->

**Lists loaded fingerprints.** Compare each fingerprint with the keys registered on your services. See [ssh-add(1)](https://man.openbsd.org/ssh-add.1).

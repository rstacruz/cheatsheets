---
title: How to generate a P-384 SSH key
link_title: Generate P-384 SSH key
subtitle: ECDSA stopgap key
logo: { set: icon-park-outline, name: key }
category: Networking
layout: snippet
parent: /post-quantum-ssh
description: 'Run `ssh-keygen -t ecdsa -b 384` to create a P-384 SSH key when your service does not accept ML-DSA keys.'
last_verified_with: "OpenSSH 10.6p2."
created_at: 2026-12-05
updated: 2026-12-05
links:
  - title: Key upgrade guide
    url: https://sethmlarson.dev/how-to-find-and-upgrade-256-bit-curve-keys
  - title: Post-quantum SSH keys cheatsheet
    url: /post-quantum-ssh
---

## Generate a key
<!-- {: .-snippets} -->

### Create a P-384 key
<!-- {: .-snippet} -->

```sh
ssh-keygen -t ecdsa -b 384 \
  -C 'me@laptop'
```
<!-- {: data-highlight="-b 384"} -->

**Selects the P-384 curve.** ECDSA defaults to 256 bits, so `-b 384` matters. Hardware `ecdsa-sk` keys are P-256 only. See [ssh-keygen(1)](https://man.openbsd.org/ssh-keygen.1).

### Check the fingerprint
<!-- {: .-snippet} -->

```sh
ssh-keygen -lf ~/.ssh/id_ecdsa.pub
```
<!-- {: data-highlight="-lf"} -->

**Shows the curve size.** The output must read `384 ... (ECDSA)`. See [ssh-keygen(1)](https://man.openbsd.org/ssh-keygen.1).

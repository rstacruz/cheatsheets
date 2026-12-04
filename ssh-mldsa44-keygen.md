---
title: How to generate a post-quantum SSH key
link_title: Generate ML-DSA SSH key
subtitle: ML-DSA-44 and Ed25519 hybrid
logo: { set: icon-park-outline, name: key }
category: Networking
layout: snippet
parent: /post-quantum-ssh
description: 'Run `ssh-keygen -t mldsa44-ed25519` to create a hybrid ML-DSA-44 and Ed25519 SSH key with OpenSSH 10.6 or newer.'
last_verified_with: "OpenSSH 10.6p2."
created_at: 2026-12-05
updated: 2026-12-05
links:
  - title: OpenSSH 10.6 release notes
    url: https://www.openssh.org/txt/release-10.6
  - title: Post-quantum SSH keys cheatsheet
    url: /post-quantum-ssh
---

## Generate a key
<!-- {: .-snippets} -->

### Create an ML-DSA hybrid key
<!-- {: .-snippet} -->

```sh
ssh-keygen -t mldsa44-ed25519 \
  -C 'me@laptop'
```
<!-- {: data-highlight="-t mldsa44-ed25519"} -->

**Creates a hybrid key pair.** Writes `~/.ssh/id_mldsa44_ed25519` and `.pub`; regenerate experimental `@openssh.com` keys. See [OpenSSH 10.6 release notes](https://www.openssh.org/txt/release-10.6).

### Show the fingerprint
<!-- {: .-snippet} -->

```sh
ssh-keygen -lf ~/.ssh/id_mldsa44_ed25519.pub
```
<!-- {: data-highlight="-lf"} -->

**Prints the fingerprint and type.** The output ends with `(MLDSA44-ED25519)`. See [ssh-keygen(1)](https://man.openbsd.org/ssh-keygen.1).

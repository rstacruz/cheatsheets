---
title: How to generate a Minisign key pair
link_title: Generate Minisign keys
subtitle: SLH-DSA or Ed25519 keys
description: 'Run `minisign -G` to create minisign2.pub and a password-protected secret key; add `-G -E` for Ed25519.'
layout: snippet
parent: /minisign
category: Devops
logo: { set: icon-park-outline, name: shield }
created_at: 2026-12-07
updated: 2026-12-07
last_verified_with: "minisign 2.0.0."
links:
  - title: Minisign documentation
    url: https://jedisct1.github.io/minisign/
  - title: Minisign cheatsheet
    url: /minisign
---

## Key pairs
<!-- {: .-snippets} -->

### Generate a key pair
<!-- {: .-snippet} -->

```bash
minisign -G
```
<!-- {: data-highlight="minisign -G"} -->

**Creates SLH-DSA keys.** The public key lands in `minisign2.pub` and the encrypted secret key in `~/.minisign/minisign2.key`. See [Creating a key pair](https://jedisct1.github.io/minisign/#creating-a-key-pair).

### Choose file paths
<!-- {: .-snippet} -->

```bash
minisign -G -p release.pub \
  -s release.key
```
<!-- {: data-highlight="-p release.pub; -s release.key"} -->

**Names the key files.** `-p` sets the public key path and `-s` the secret key path. See [Usage](https://jedisct1.github.io/minisign/#usage).

### Skip the password
<!-- {: .-snippet} -->

```bash
minisign -G -W
```
<!-- {: data-highlight="-W"} -->

**Leaves the key unencrypted.** `-W` suits unattended signing, so restrict access to the secret key file. See [Usage](https://jedisct1.github.io/minisign/#usage).

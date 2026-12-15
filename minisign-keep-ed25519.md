---
title: How to keep Ed25519 signatures with Minisign
link_title: Keep Ed25519 with Minisign
subtitle: Compatibility with Minisign 0.12
description: 'Run `minisign -G -E` for an Ed25519 key pair that Minisign 0.12 can verify; sign with `-E -S -m file.txt`.'
layout: snippet
parent: /minisign
category: Security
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

## Compatibility
<!-- {: .-snippets} -->

### Generate an Ed25519 key pair
<!-- {: .-snippet} -->

```bash
minisign -G -E
```
<!-- {: data-highlight="-G -E"} -->

**Uses the older algorithm.** The files are `minisign.pub` and `~/.minisign/minisign.key`; Minisign 0.12 can verify their signatures. See [Creating a key pair](https://jedisct1.github.io/minisign/#creating-a-key-pair).

### Sign with Ed25519
<!-- {: .-snippet} -->

```bash
minisign -E -S -m file.txt
```
<!-- {: data-highlight="-E -S"} -->

**Selects the Ed25519 key.** When both key types are installed, `-E` writes `file.txt.minisig`. See [Signing files](https://jedisct1.github.io/minisign/#signing-a-file).

### Verify with Ed25519
<!-- {: .-snippet} -->

```bash
minisign -V -m file.txt \
  -p minisign.pub
```
<!-- {: data-highlight="-p minisign.pub"} -->

**Picks the Ed25519 signature.** Explicit `-p` keeps verification from defaulting to `minisign2.pub`. See [Verifying a file](https://jedisct1.github.io/minisign/#verifying-a-file).

### Keep both signatures
<!-- {: .-snippet} -->

```bash
# SLH-DSA signature
minisign -S -m file.txt
```
<!-- {: data-highlight="minisign -S"} -->

```bash
# Ed25519 signature
minisign -E -S -m file.txt
```
<!-- {: data-highlight="minisign -E"} -->

**Signs once per key type.** Official releases ship both `.minisig2` and `.minisig`; verify each with its own key. See [Release 2.0.0](https://github.com/jedisct1/minisign/releases/tag/2.0.0).

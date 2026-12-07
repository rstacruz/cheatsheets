---
title: How to sign a file with Minisign
link_title: Sign a file with Minisign
subtitle: Signatures and comments
description: 'Run `minisign -S -m file.txt` to write file.txt.minisig2; `-t "version 2.0.0"` adds a trusted comment and `-E -S -m file.txt` selects Ed25519.'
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

## Signing
<!-- {: .-snippets} -->

### Sign a file
<!-- {: .-snippet} -->

```bash
minisign -S -m file.txt
```
<!-- {: data-highlight="minisign -S"} -->

**Writes a signature.** `file.txt.minisig2` sits beside the file; Ed25519 keys write `file.txt.minisig`. See [Signing files](https://jedisct1.github.io/minisign/#signing-a-file).

### Add a trusted comment
<!-- {: .-snippet} -->

```bash
minisign -S -m file.txt \
  -t 'version 2.0.0'
```
<!-- {: data-highlight="-t"} -->

**Signs the comment too.** Changing the trusted comment after signing makes verification fail. See [Trusted comments](https://jedisct1.github.io/minisign/#trusted-comments).

### Add an untrusted comment
<!-- {: .-snippet} -->

```bash
minisign -S -m file.txt \
  -c 'download from example.com'
```
<!-- {: data-highlight="-c"} -->

**Labels the signature.** The untrusted first line can be edited later, so never rely on it for version data. See [Signature format](https://jedisct1.github.io/minisign/#signature-format).

### Sign several files
<!-- {: .-snippet} -->

```bash
minisign -S -m a.txt b.txt
```
<!-- {: data-highlight="a.txt b.txt"} -->

**Creates one signature each.** Every file gets its own `.minisig2` file. See [Signing files](https://jedisct1.github.io/minisign/#signing-a-file).

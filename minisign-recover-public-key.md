---
title: How to recover a Minisign public key
link_title: Recover a Minisign public key
subtitle: Restore from a secret key
description: 'Run `minisign -R -p minisign2.pub` to recreate a lost public key file from the secret key; add `-R -E` for Ed25519.'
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

## Recovery
<!-- {: .-snippets} -->

### Recreate the public key
<!-- {: .-snippet} -->

```bash
minisign -R -p minisign2.pub
```
<!-- {: data-highlight="-R"} -->

**Rebuilds the missing file.** `-R` derives the public key from `~/.minisign/minisign2.key` and prompts for its password. See [Usage](https://jedisct1.github.io/minisign/#usage).

### Choose the Ed25519 key
<!-- {: .-snippet} -->

```bash
minisign -R -E -p minisign.pub
```
<!-- {: data-highlight="-R -E"} -->

**Recovers the older key.** With both secret keys installed, `-E` selects `minisign.key`. See [Usage](https://jedisct1.github.io/minisign/#usage).

### Use a custom secret key
<!-- {: .-snippet} -->

```bash
minisign -R -s release.key \
  -p release.pub
```
<!-- {: data-highlight="-s release.key"} -->

**Reads a key elsewhere.** `-s` names the secret key file directly instead of the default path. See [Usage](https://jedisct1.github.io/minisign/#usage).

### Print the inline key
<!-- {: .-snippet} -->

```bash
tail -n1 minisign2.pub
```
<!-- {: data-highlight="tail -n1"} -->

**Copies the base64 line.** Pass that line to `-P` when no public key file is available. See [Verifying a file](https://jedisct1.github.io/minisign/#verifying-a-file).

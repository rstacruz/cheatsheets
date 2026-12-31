---
title: How to find weak PGP keys
link_title: Find weak PGP keys
subtitle: PGP keyring audit
logo: { set: icon-park-outline, name: key }
category: Networking
layout: snippet
parent: /post-quantum-ssh
description: 'Run `gpg -k --keyid-format long` with greps for `25519|256` to find weak Curve25519 and 256-bit PGP keys.'
last_verified_with: "GnuPG 2.4.9."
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
gpg -k --keyid-format long \
  | grep -E '^(pub|sub) +[^/ ]*(25519|256)' \
  | grep -viE 'ky[0-9]|dil[0-9]|ml-?kem|ml-?dsa'
```
<!-- {: data-highlight="25519|256"} -->

**Finds vulnerable public keys.** The final grep excludes post-quantum algorithms. See [GnuPG manual](https://www.gnupg.org/documentation/manuals/gnupg/).

### List all keys
<!-- {: .-snippet} -->

```sh
gpg -k --keyid-format long
```
<!-- {: data-highlight="gpg -k"} -->

**Prints the public keyring.** Each primary key and subkey shows its algorithm and long key ID. See [GnuPG manual](https://www.gnupg.org/documentation/manuals/gnupg/).

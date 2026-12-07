---
title: How to verify a Minisign signature and print the file
link_title: Verify and print Minisign files
subtitle: Verification and output
description: 'Run `minisign -V -o -m file.txt -p minisign2.pub` to verify the signature and print exactly the verified content.'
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

## Verifying
<!-- {: .-snippets} -->

### Verify and print
<!-- {: .-snippet} -->

```bash
minisign -V -o -m message.txt \
  -p minisign2.pub
```
<!-- {: data-highlight="-V -o"} -->

#### Output

```text
hello minisign
```

**Prints verified bytes.** Since 2.0.0, `-o` writes only the verified content to stdout; piped input is not allowed and the file must not be writable by untrusted users. See [Usage](https://jedisct1.github.io/minisign/#usage).

### Print the trusted comment
<!-- {: .-snippet} -->

```bash
minisign -VQ -m message.txt
```
<!-- {: data-highlight="-VQ"} -->

#### Output

```text
v2.0.0
```

**Shows only the comment.** `-Q` is handy when a script needs a version or identifier. See [Trusted comments](https://jedisct1.github.io/minisign/#trusted-comments).

### Use an inline public key
<!-- {: .-snippet} -->

```bash
minisign -V -m file.txt \
  -P "$(tail -n1 minisign2.pub)"
```
<!-- {: data-highlight="-P"} -->

**Takes the key inline.** `-P` reads the base64 line from `minisign2.pub`; the key type still has to match the signature. See [Verifying a file](https://jedisct1.github.io/minisign/#verifying-a-file).

### Choose a signature file
<!-- {: .-snippet} -->

```bash
minisign -V -m file.txt \
  -x custom.sig -p minisign.pub
```
<!-- {: data-highlight="-x custom.sig"} -->

**Reads an alternate signature.** `-x` overrides the default `.minisig2` or `.minisig` path. See [Usage](https://jedisct1.github.io/minisign/#usage).

### Reject legacy signatures
<!-- {: .-snippet} -->

```bash
minisign -V -H -m file.txt \
  -x legacy.sig -p minisign.pub
```
<!-- {: data-highlight="-H"} -->

**Requires prehashing.** `-H` rejects legacy Ed25519 signatures, which sign the raw file instead of a prehash. See [Pre-hashing](https://jedisct1.github.io/minisign/#pre-hashing).

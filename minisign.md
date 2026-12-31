---
title: Minisign
subtitle: File signing tool
logo: { set: icon-park-outline, name: shield }
category: Security
tier: t2
created_at: 2026-12-17
updated: 2026-12-17
last_verified_at: 2026-12-17
last_verified_with: "minisign 2.0.0."
fragments:
  - "minisign -G"
  - "-G -E"
  - "minisign2.pub"
  - "minisign2.key"
  - ".minisig2"
  - "-S -m"
  - "-E -S -m"
  - "-t 'version"
  - "-c 'download"
  - "-V -m"
  - '"$(tail -n1"'
  - "-VQ"
  - "-o"
  - "-R -p"
  - "-x legacy.sig"
  - "-H"
intro: |
  [Minisign](https://jedisct1.github.io/minisign/) signs files and verifies signatures with SLH-DSA or Ed25519 keys. This sheet covers keys, signing, verification, comments, and migration.
links:
  - title: Minisign documentation
    url: https://jedisct1.github.io/minisign/
  - title: Release 2.0.0
    url: https://github.com/jedisct1/minisign/releases/tag/2.0.0
  - title: Minisign releases
    url: https://github.com/jedisct1/minisign/releases
---

## Essentials
<!-- {: .-three-column} -->

### Generate keys

```bash
minisign -G
# creates minisign2.pub
# and ~/.minisign/minisign2.key
```
<!-- {: data-highlight="minisign -G"} -->

SLH-DSA is the post-quantum default; Minisign 0.12 cannot verify `minisign2` keys, so pick Ed25519 for old verifiers. The secret key is password-protected (`-W` skips it).

See: [Creating a key pair](https://jedisct1.github.io/minisign/#creating-a-key-pair)

### Sign a file

```bash
minisign -S -m release.zip
# creates release.zip.minisig2
```
<!-- {: data-highlight="minisign -S"} -->

An Ed25519 key writes `.minisig`. Pass several files after `-m` to sign each one.

See: [Signing files](https://jedisct1.github.io/minisign/#signing-a-file)

### Verify a file

```bash
minisign -V -m release.zip \
  -p minisign2.pub
```
<!-- {: data-highlight="minisign -V"} -->

The signature file must sit beside the file unless `-x` names it. Verification succeeds only for the key type that signed it.

See: [Verifying a file](https://jedisct1.github.io/minisign/#verifying-a-file)

## Verification
<!-- {: .-three-column} -->

### Public key inline

```bash
file=release.zip
minisign -V -m "$file" \
  -P "$(tail -n1 minisign2.pub)"
```
<!-- {: data-highlight="-P"} -->

`-P` takes the base64 key line directly; here it is read from `minisign2.pub` so no long key is typed.

See: [Verifying a file](https://jedisct1.github.io/minisign/#verifying-a-file)

### Print only the comment

```bash
minisign -VQ -m release.zip
```
<!-- {: data-highlight="-VQ"} -->

`-Q` suppresses the verification message and prints just the trusted comment.

See: [Trusted comments](https://jedisct1.github.io/minisign/#trusted-comments)

### Output verified content

```bash
minisign -V -o -m message.txt \
  -p minisign2.pub
```
<!-- {: data-highlight="-o"} -->

Since 2.0.0, `-o` prints exactly the verified bytes; it cannot be used with piped input. Do not let untrusted users write the file.

See: [Usage](https://jedisct1.github.io/minisign/#usage)

### Require prehashing

```bash
minisign -V -H -m message.txt \
  -x legacy.sig -p minisign.pub
```
<!-- {: data-highlight="-H"} -->

Prehashing hashes the file first, so signing and verification need little memory. `-H` rejects legacy Ed25519 signatures, which are not prehashed.

See: [Pre-hashing](https://jedisct1.github.io/minisign/#pre-hashing)

## Comments

### Trusted comment

```bash
minisign -S -m release.zip \
  -t 'version 2.0.0'
```
<!-- {: data-highlight="-t"} -->

`-t` stores a comment covered by the signature. Editing it afterwards makes verification fail. Since 2.0.0, trusted comments with control characters or invalid UTF-8 are rejected.

See: [Trusted comments](https://jedisct1.github.io/minisign/#trusted-comments)

### Untrusted comment

```bash
minisign -S -m release.zip \
  -c 'download from example.com'
```
<!-- {: data-highlight="-c"} -->

The first line of a signature is freely editable. Never use it for instructions or version data.

See: [Signature format](https://jedisct1.github.io/minisign/#signature-format)

## Key management
<!-- {: .-three-column} -->

### Ed25519 key pair

```bash
minisign -G -E
```
<!-- {: data-highlight="-G -E"} -->

Writes `minisign.pub` and `~/.minisign/minisign.key`; Minisign 0.12 can verify their signatures. Both key types can coexist.

See: [Creating a key pair](https://jedisct1.github.io/minisign/#creating-a-key-pair)

### Select the Ed25519 key

```bash
minisign -E -S -m release.zip
```
<!-- {: data-highlight="-E -S"} -->

With both keys installed, `-E` signs with the default Ed25519 key and writes `.minisig`. It cannot be combined with `-s`.

See: [Signing files](https://jedisct1.github.io/minisign/#signing-a-file)

### Recover a public key

```bash
minisign -R -p minisign2.pub
```
<!-- {: data-highlight="-R"} -->

Recreates the public key file from `~/.minisign/minisign2.key`; add `-E` to select the Ed25519 key.

See: [Usage](https://jedisct1.github.io/minisign/#usage)

## Two signatures
<!-- {: .-three-column} -->

### Sign with both key types

```bash
# SLH-DSA signature
minisign -S -m release.zip
```
<!-- {: data-highlight="-S -m release.zip"} -->

```bash
# Ed25519 signature
minisign -E -S -m release.zip
```
<!-- {: data-highlight="-E -S -m release.zip"} -->

One file gets `release.zip.minisig2` and `release.zip.minisig`, as official releases do. Minisign has no threshold rule: verify both when a policy requires both.

See: [Release 2.0.0](https://github.com/jedisct1/minisign/releases/tag/2.0.0)

### Verify each signature

```bash
# SLH-DSA signature
minisign -V -m release.zip \
  -p minisign2.pub
```
<!-- {: data-highlight="-p minisign2.pub"} -->

```bash
# Ed25519 signature
minisign -V -m release.zip \
  -p minisign.pub
```
<!-- {: data-highlight="-p minisign.pub"} -->

`-p` selects the public key, whose type picks `.minisig2` or `.minisig`; use `-x` for another signature file. With no `-p`, `minisign2.pub` is used, or `minisign.pub` if absent.

See: [Verifying a file](https://jedisct1.github.io/minisign/#verifying-a-file)

### Verify official releases

```bash
file=minisign-2.0.0-linux.tar.gz
minisign -V -m "$file" \
  -P "$(tail -n1 minisign2.pub)"
```

Save the publisher's SLH-DSA key as `minisign2.pub` first. Official archives also carry a `.minisig` signed with an Ed25519 key.

See: [Verification of official releases](https://github.com/jedisct1/minisign#verification-of-official-releases)

## Also see

- [Post-quantum SSH cheatsheet](./post-quantum-ssh)
- [GnuPG cheatsheet](./gnupg)

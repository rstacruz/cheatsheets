---
title: SSH keygen
subtitle: Key generation utility
logo: { set: icon-park-outline, name: key }
category: Networking
tier: t3
created_at: 2026-12-04
updated: 2026-12-04
last_verified_at: 2026-12-04
last_verified_with: "OpenSSH 10.6p2."
fragments:
  - "ssh-keygen -t"
  - "-t ed25519"
  - "SHA256:"
  - "-b 4096"
  - '-C "me@exam'
  - "known_hosts"
  - "-f ~/.ssh/id_"
  - "-N ''"
  - "-lf key.pub"
  - "-p"
  - "-c"
  - "-F github.com"
  - "-E md5"
  - "-R github.com"
  - "-H"
  - "-y -f id_ed"
intro: |
  `ssh-keygen` creates SSH key pairs and manages comments, passphrases, and host keys. This sheet covers key types, fingerprints, and `known_hosts` maintenance.
links:
  - title: ssh-keygen(1)
    url: https://man.openbsd.org/ssh-keygen.1
  - title: OpenSSH manuals
    url: https://www.openssh.com/manual.html
  - title: SSH cheatsheet
    url: /ssh
---

## Generate
<!-- {: .-three-column} -->

### Create a key
<!-- {: .-prime} -->

```bash
ssh-keygen -t ed25519 -C "me@example.com"
```
<!-- {: data-highlight="ssh-keygen"} -->

Writes `~/.ssh/id_ed25519` and its `.pub` file. Set a passphrase when prompted.

See: [ssh-keygen(1)](https://man.openbsd.org/ssh-keygen.1)

### Key types

```bash
ssh-keygen -t ed25519
ssh-keygen -t rsa -b 4096
ssh-keygen -t ecdsa -b 521
ssh-keygen -t ed25519-sk
```
<!-- {: data-highlight="-t ed25519; -t rsa; -t ecdsa; -t ed25519-sk"} -->

Ed25519 is the usual default. RSA defaults to 3072 bits; add `-b 4096` for a larger key. `-sk` keys live on a security key.

See: [ssh-keygen(1)](https://man.openbsd.org/ssh-keygen.1)

### Custom filename

```bash
ssh-keygen -t ed25519 \
  -f ~/.ssh/id_work \
  -C "work laptop"
```
<!-- {: data-highlight="-f ~/.ssh/id_work"} -->

`-f` writes the private key and its `.pub` sibling.

See: [ssh-keygen(1)](https://man.openbsd.org/ssh-keygen.1)

## Inspect
<!-- {: .-three-column} -->

### Fingerprint

```bash
ssh-keygen -lf ~/.ssh/id_ed25519.pub
```
<!-- {: data-highlight="-lf"} -->

Prints the bit length, SHA256 fingerprint, comment, and algorithm.

See: [ssh-keygen(1)](https://man.openbsd.org/ssh-keygen.1)

### Public key from private

```bash
ssh-keygen -y -f ~/.ssh/id_ed25519
```
<!-- {: data-highlight="-y"} -->

Recreates the public key from the private one; copy it into `authorized_keys`.

See: [ssh-keygen(1)](https://man.openbsd.org/ssh-keygen.1)

### MD5 fingerprint

```bash
ssh-keygen -l -E md5 \
  -f ~/.ssh/id_ed25519.pub
```
<!-- {: data-highlight="-E md5"} -->

`-E md5` prints the older colon-separated digest; SHA256 is the default.

See: [ssh-keygen(1)](https://man.openbsd.org/ssh-keygen.1)

## Manage
<!-- {: .-three-column} -->

### Change passphrase

```bash
ssh-keygen -p -f ~/.ssh/id_ed25519
```
<!-- {: data-highlight="-p"} -->

Prompts for the old and new passphrases, then re-encrypts the key in place.

See: [ssh-keygen(1)](https://man.openbsd.org/ssh-keygen.1)

### Remove passphrase

```bash
ssh-keygen -p -P oldpass \
  -N '' -f ~/.ssh/id_ed25519
```
<!-- {: data-highlight="-N ''"} -->

`-P` and `-N` supply passphrases without prompts; an empty `-N` removes one.

See: [ssh-keygen(1)](https://man.openbsd.org/ssh-keygen.1)

### Change comment

```bash
ssh-keygen -c -C "work laptop" \
  -f ~/.ssh/id_ed25519
```
<!-- {: data-highlight="-c"} -->

Changes only the label printed with the public key, not the key itself.

See: [ssh-keygen(1)](https://man.openbsd.org/ssh-keygen.1)

## Host keys
<!-- {: .-three-column} -->

### Find an entry

```bash
ssh-keygen -F github.com \
  -f ~/.ssh/known_hosts
```
<!-- {: data-highlight="-F"} -->

Prints matching host keys with their line numbers.

See: [ssh-keygen(1)](https://man.openbsd.org/ssh-keygen.1)

### Remove an entry

```bash
ssh-keygen -R github.com
```
<!-- {: data-highlight="-R"} -->

Removes the host key and saves the previous file as `.old`. Use `[host]:2222` for a non-default port.

See: [ssh-keygen(1)](https://man.openbsd.org/ssh-keygen.1)

### Hash hostnames

```bash
ssh-keygen -H -f ~/.ssh/known_hosts
```
<!-- {: data-highlight="-H"} -->

Replaces hostnames and addresses with hashes; delete the `.old` copy once it is verified.

See: [ssh-keygen(1)](https://man.openbsd.org/ssh-keygen.1)

### Check a remote key

```bash
ssh-keyscan github.com | ssh-keygen -lf -
```
<!-- {: data-highlight="ssh-keyscan"} -->

Compare the fingerprint with the host's published value before accepting it.

See: [ssh-keyscan(1)](https://man.openbsd.org/ssh-keyscan.1)

## Also see

- [SSH cheatsheet](./ssh)
- [SSH tunnel cheatsheet](./ssh-tunnel)

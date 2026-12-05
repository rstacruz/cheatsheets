---
title: Post-quantum SSH keys
subtitle: ML-DSA key migration
logo: { set: icon-park-outline, name: key }
category: Networking
created_at: 2026-12-05
updated: 2026-12-05
last_verified_at: 2026-12-05
last_verified_with: "OpenSSH 10.6p2, GnuPG 2.4.9."
tier: t2
fragments:
  - "ssh-add -L"
  - "ssh -Q key"
  - "gpg -k"
  - "mldsa44-ed25519"
  - "ssh-keygen -t"
  - "-t ecdsa"
  - "-b 384"
  - "-b 4096"
  - "nistp256"
  - "ml-?dsa"
  - "ssh-add -d"
  - "grep -i mldsa"
  - "25519"
  - "P-384"
  - "RSA-4096"
  - "me@laptop"
keywords:
  - post quantum ssh
  - mldsa44 ed25519
  - p384 ssh key
  - ssh key upgrade
intro: |
  Every command runs on the client, not the server. Replace 256-bit SSH/PGP keys with ML-DSA, or use P-384 and RSA-4096 as stopgaps.
links:
  - title: Key upgrade guide
    url: https://sethmlarson.dev/how-to-find-and-upgrade-256-bit-curve-keys
  - title: NSA/CNSA 2.0 guidance
    url: https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/
  - title: OpenSSH 10.6 release notes
    url: https://www.openssh.org/txt/release-10.6
  - title: GitHub ML-DSA discussion
    url: https://github.com/orgs/community/discussions/214623
---

## Quick start
<!-- {: .-three-column} -->

### Check ML-DSA support

```bash
ssh -Q key | grep -i mldsa
```
<!-- {: data-highlight="-Q key"} -->

**On the client.** `ssh -Q key` describes this OpenSSH install, not the server. OpenSSH 10.6 prints `ssh-mldsa44-ed25519` and its `-cert` variant; no output means no support.

See: [OpenSSH 10.6 release notes](https://www.openssh.org/txt/release-10.6)

### Generate a hybrid key

```bash
ssh-keygen -t mldsa44-ed25519 \
  -C 'me@laptop'
```
<!-- {: data-highlight="-t mldsa44-ed25519"} -->

**On your machine.** `ssh-keygen` writes the key pair locally; OpenSSH 10.6 enables this type by default. Regenerate keys made with the older `@openssh.com` experimental variant.

See: [OpenSSH 10.6 release notes](https://www.openssh.org/txt/release-10.6)

### Find keys to replace

```bash
ssh-add -L \
  | grep -E '^[^ ]*(nistp256|25519)' \
  | grep -vE '^[^ ]*ml-?dsa'
```
<!-- {: data-highlight="nistp256|25519"} -->

**In your local agent.** `ssh-add -L` reads this machine's agent, not a server. It lists P-256 and Ed25519 keys; ML-DSA hybrids also match `25519`, so the second grep drops them.

See: [key upgrade guide](https://sethmlarson.dev/how-to-find-and-upgrade-256-bit-curve-keys) for the grep filters

### Client or service

| Runs on | What it means |
| --- | --- |
| **Client** | Your local terminal: `ssh -Q key`, `ssh-keygen`, `ssh-add`, `gpg -k` |
| **Service** | The remote host or GitHub accepts your registered public key |

<!-- {: .-headers} -->

A key works only when the local client can use it and the remote service accepts it.

See: [check support](#check-ml-dsa-support) and [service support](#service-support)

## Algorithm guide

### Preferred

| Algorithm | Outlook |
| --- | --- |
| `ssh-mldsa44-ed25519` | Hybrid PQ key; use when both ends support it |
| `ssh-mldsa44-ed25519-cert` | Certificate form of the same key type |
| `ML-DSA-87` | CNSA 2.0 signature target; not an OpenSSH 10.6 key type |

<!-- {: .-headers} -->

Both `ssh -Q key` and `ssh -Q key-plain` run on the client; the latter lists types `ssh-keygen` can generate.

See: [OpenSSH 10.6 release notes](https://www.openssh.org/txt/release-10.6)

### Replace or avoid

| Algorithm | Outlook |
| --- | --- |
| `ecdsa-sha2-nistp384` | P-384 stopgap; not post-quantum |
| `rsa` with `-b 4096` | RSA-4096 stopgap; not post-quantum |
| `ssh-ed25519` | 256-bit curve; replace |
| `ecdsa-sha2-nistp256` | P-256; replace |
| `sk-ssh-ed25519@openssh.com` | 256-bit hardware key; replace |
| `sk-ecdsa-sha2-nistp256@openssh.com` | P-256 hardware key; replace |
| **DSA** | Removed in OpenSSH 10.0 |

<!-- {: .-headers} -->

The upgrade guide targets 256-bit curves; DSA no longer works in OpenSSH 10.0.

See: [key upgrade guide](https://sethmlarson.dev/how-to-find-and-upgrade-256-bit-curve-keys) for the replacement advice

### Service support

| Target | ML-DSA SSH keys |
| --- | --- |
| GitHub | Not accepted for auth or signing yet |
| `OpenSSH 10.6+` | Enabled by default |

<!-- {: .-headers} -->

Your client may support a key that a service refuses: GitHub tracks `ssh-mldsa44-ed25519` but has not shipped it. Use a stopgap there.

See: [GitHub ML-DSA SSH discussion](https://github.com/orgs/community/discussions/214623)

## Stopgaps

### P-384 stopgap

```bash
ssh-keygen -t ecdsa -b 384 \
  -C 'me@laptop'
```
<!-- {: data-highlight="-b 384"} -->

Run `ssh-keygen` locally. Use P-384 where ML-DSA is unavailable; hardware `ecdsa-sk` keys are P-256 only, so use a software key here.

See: [key upgrade guide](https://sethmlarson.dev/how-to-find-and-upgrade-256-bit-curve-keys) for the stopgap advice

### RSA-4096 stopgap

```bash
ssh-keygen -t rsa -b 4096 \
  -C 'me@laptop'
```
<!-- {: data-highlight="-b 4096"} -->

Run `ssh-keygen` locally. RSA-4096 works with services and password managers that reject newer key types; it is not post-quantum.

See: [key upgrade guide](https://sethmlarson.dev/how-to-find-and-upgrade-256-bit-curve-keys) for the stopgap advice

## PGP keys

### Find weak keys

```bash
gpg -k --keyid-format long \
  | grep -E '^(pub|sub) +[^/ ]*(25519|256)' \
  | grep -viE 'ky[0-9]|dil[0-9]|ml-?kem|ml-?dsa'
```
<!-- {: data-highlight="25519|256"} -->

**On your machine.** `gpg -k` reads this computer's public keyring. It finds Curve25519 and 256-bit keys; the second grep removes post-quantum keys.

See: [key upgrade guide](https://sethmlarson.dev/how-to-find-and-upgrade-256-bit-curve-keys) for the grep filters

### List all keys

```bash
gpg -k --keyid-format long
```
<!-- {: data-highlight="gpg -k"} -->

**On your machine.** `gpg -k` prints the public keyring: every primary key and subkey with its algorithm and long key ID.

See: [GnuPG manual](https://www.gnupg.org/documentation/manuals/gnupg/)

## Rotate keys
<!-- {: .-three-column} -->

### Add a key to the agent

```bash
ssh-add ~/.ssh/id_mldsa44_ed25519
```
<!-- {: data-highlight="ssh-add"} -->

**On your machine.** Agent-loaded keys are offered to servers automatically.

See: [ssh-add(1)](https://man.openbsd.org/ssh-add.1)

### Register and test

```bash
cat ~/.ssh/id_mldsa44_ed25519.pub
```
<!-- {: data-highlight="cat"} -->

**On your machine.** `cat` prints the public key to paste into each service's SSH settings; test a login from this client before retiring the old key.

See: [key upgrade guide](https://sethmlarson.dev/how-to-find-and-upgrade-256-bit-curve-keys) for the registration steps

### Remove a key from the agent

```bash
ssh-add -d ~/.ssh/id_ed25519.pub
```
<!-- {: data-highlight="ssh-add -d"} -->

**On your machine.** After the new key works, unregister the old one from services, then remove it from the agent.

See: [ssh-add(1)](https://man.openbsd.org/ssh-add.1)

---
title: How to check SSH ML-DSA support
link_title: Check SSH ML-DSA support
subtitle: OpenSSH key types
logo: { set: icon-park-outline, name: key }
category: Networking
layout: snippet
parent: /post-quantum-ssh
description: 'Run `ssh -Q key | grep -i mldsa` to see whether your OpenSSH client supports `ssh-mldsa44-ed25519` keys.'
last_verified_with: "OpenSSH 10.6p2."
created_at: 2026-12-05
updated: 2026-12-05
links:
  - title: OpenSSH 10.6 release notes
    url: https://www.openssh.org/txt/release-10.6
  - title: Post-quantum SSH keys cheatsheet
    url: /post-quantum-ssh
---

## Check support
<!-- {: .-snippets} -->

### List key types
<!-- {: .-snippet} -->

#### Command

```sh
ssh -Q key | grep -i mldsa
```
<!-- {: data-highlight="-Q key"} -->

#### Output on OpenSSH 10.6p2

```text
ssh-mldsa44-ed25519
ssh-mldsa44-ed25519-cert
```

**Confirms client support.** Empty output means key generation with ML-DSA will fail. See [OpenSSH 10.6 release notes](https://www.openssh.org/txt/release-10.6).

### Check loaded keys
<!-- {: .-snippet} -->

```sh
ssh-add -L | grep -i mldsa
```
<!-- {: data-highlight="ssh-add -L"} -->

**Lists ML-DSA keys.** P-384 and RSA keys need their own type check. See [ssh-add(1)](https://man.openbsd.org/ssh-add.1).

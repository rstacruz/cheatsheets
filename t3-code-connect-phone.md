---
title: How to connect T3 Code from your phone
link_title: Connect phone to T3 Code
subtitle: Remote access on mobile
category: Agent IDEs
layout: snippet
parent: /t3-code
description: "Run `t3 up` on the host, then sign in to the T3 Code mobile app with the same T3 Connect account and pick the environment."
created_at: 2026-12-06
updated: 2026-12-06
last_verified_with: "T3 Code CLI 0.1.13."
last_verified_at: 2026-12-06
keywords: [T3 Code remote access, T3 Connect, mobile app]
links:
  - title: Remote access
    url: https://t3.codes/docs/remote-access
  - title: T3 Code cheatsheet
    url: /t3-code
---

## Remote access
<!-- {: .-snippets} -->

### Set up the host
<!-- {: .-snippet} -->

```sh
t3 up
```
<!-- {: data-highlight="t3 up"} -->

**Enables T3 Connect.** Sign in through the printed link; the tunnel avoids router port-forwarding. See [T3 Connect](https://t3.codes/docs/remote-access#t3-connect-recommended).

### Pair the phone
<!-- {: .-snippet} -->

```sh
t3 pair
```
<!-- {: data-highlight="t3 pair"} -->

**Pairs the phone.** Install the iOS or Android app, then scan the QR code or open the pairing link. See [Remote access](https://t3.codes/docs/remote-access).

### Pair over a LAN
<!-- {: .-snippet} -->

#### Background
```sh
t3 up --lan
```
<!-- {: data-highlight="--lan"} -->

#### Pair
```sh
t3 pair
```

**Uses a local route.** Plain HTTP pairing opens in a local browser or the desktop and mobile apps, not the hosted web app. See [Pair over a LAN](https://t3.codes/docs/remote-access#pair-over-a-lan-or-private-network).

### Use Tailscale HTTPS
<!-- {: .-snippet} -->

#### Serve
```sh
t3 serve --tailscale-serve
```
<!-- {: data-highlight="--tailscale-serve"} -->

#### Pair
```sh
t3 pair --tailscale
```
<!-- {: data-highlight="--tailscale"} -->

**Reaches app.t3.codes.** Both devices need a tailnet with MagicDNS and HTTPS certificates. See [Tailscale HTTPS](https://t3.codes/docs/remote-access#tailscale-https).

---
title: How to install a snap package
link_title: Install a snap
subtitle: From the Snap Store
logo: { src: /assets/logos/snapcraft.svg }
category: Package managers
layout: snippet
parent: /snap
description: "Run `sudo snap install vlc` to install an app from the Snap Store with its required base snaps."
last_verified_with: "snapd 2.78 (Ubuntu 24.04)."
created_at: 2026-11-29
updated: 2026-11-29
links:
  - title: Get started with snaps
    url: https://snapcraft.io/docs/tutorials/get-started/
  - title: Snap cheatsheet
    url: /snap
---

## Install a snap
<!-- {: .-snippets} -->

### From the store
<!-- {: .-snippet} -->

```sh
sudo snap install vlc
```
<!-- {: data-highlight="snap install"} -->

**Installs from the Snap Store.** Snapd also pulls in the base snaps the app needs. See [Get started](https://snapcraft.io/docs/tutorials/get-started/#install-the-snap).

### From a channel
<!-- {: .-snippet} -->

```sh
sudo snap install --channel=edge vlc
```
<!-- {: data-highlight="--channel=edge"} -->

**Chooses a release channel.** `edge` receives changes first; `stable` is the default. See [Channels and tracks](https://snapcraft.io/docs/explanation/how-snaps-work/channels-and-tracks/).

### Without aliases
<!-- {: .-snippet} -->

```sh
sudo snap install lxd --unaliased
```
<!-- {: data-highlight="--unaliased"} -->

**Keeps aliases disabled.** The snap's default aliases stay disabled until enabled explicitly. See [Apps and aliases](https://snapcraft.io/docs/how-to-guides/manage-snaps/apps-and-aliases/#apps-and-aliases).

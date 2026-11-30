---
title: How to connect snap interfaces
link_title: Connect snap interfaces
subtitle: Grant access to resources
logo: { src: /assets/logos/snapcraft.svg }
category: Package managers
layout: snippet
parent: /snap
description: "Run `sudo snap connect vlc:camera` to grant an app access to a system slot; omit the slot to match the plug name."
last_verified_with: "snapd 2.78 (Ubuntu 24.04)."
created_at: 2026-11-29
updated: 2026-11-29
links:
  - title: Connect interfaces
    url: https://snapcraft.io/docs/how-to-guides/manage-snaps/connect-interfaces/
  - title: Snap cheatsheet
    url: /snap
---

## Connect interfaces
<!-- {: .-snippets} -->

### Connect a plug
<!-- {: .-snippet} -->

```sh
sudo snap connect vlc:camera
```
<!-- {: data-highlight="snap connect"} -->

**Connects to a system slot.** With no second argument, snapd uses the slot matching the plug's name. See [Manual connections](https://snapcraft.io/docs/how-to-guides/manage-snaps/connect-interfaces/#manual-connections).

### Find missing connections
<!-- {: .-snippet} -->

```sh
snap connections vlc
```
<!-- {: data-highlight="snap connections"} -->

**Lists plugs and slots.** A `-` in the slot column means the interface is not connected. See [Snap connections](https://snapcraft.io/docs/how-to-guides/manage-snaps/connect-interfaces/#snap-connections).

### Disconnect a plug
<!-- {: .-snippet} -->

```sh
sudo snap disconnect vlc:camera
```
<!-- {: data-highlight="snap disconnect"} -->

**Revokes the interface.** Manually disconnected interfaces stay disconnected across refreshes. See [snap(8)](https://manpages.ubuntu.com/manpages/noble/man8/snap.8.html).

### List by interface
<!-- {: .-snippet} -->

```sh
snap interface audio-playback
```
<!-- {: data-highlight="snap interface"} -->

**Shows users of an interface.** Lists the plugs and slots that reference it. See [Listing interfaces](https://snapcraft.io/docs/how-to-guides/manage-snaps/connect-interfaces/#listing-interfaces).

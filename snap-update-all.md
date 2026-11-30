---
title: How to update all snap packages
link_title: Update all snaps
subtitle: Refresh with a preview
logo: { src: /assets/logos/snapcraft.svg }
category: Package managers
layout: snippet
parent: /snap
description: "Run `sudo snap refresh` to update every installed snap to the newest revision in its tracked channel."
last_verified_with: "snapd 2.78 (Ubuntu 24.04)."
created_at: 2026-11-29
updated: 2026-11-29
links:
  - title: Manage updates
    url: https://snapcraft.io/docs/how-to-guides/manage-snaps/manage-updates/
  - title: Snap cheatsheet
    url: /snap
---

## Update snaps
<!-- {: .-snippets} -->

### Refresh everything
<!-- {: .-snippet} -->

```sh
sudo snap refresh
```
<!-- {: data-highlight="snap refresh"} -->

**Refreshes every installed snap.** Each snap moves to the newest revision in the channel it tracks. See [Manage updates](https://snapcraft.io/docs/how-to-guides/manage-snaps/manage-updates/).

### Preview pending updates
<!-- {: .-snippet} -->

```sh
snap refresh --list
```
<!-- {: data-highlight="--list"} -->

**Lists pending refreshes.** Shows the new revisions without applying them. See [snap(8)](https://manpages.ubuntu.com/manpages/noble/man8/snap.8.html).

### Check the schedule
<!-- {: .-snippet} -->

```sh
snap refresh --time
```
<!-- {: data-highlight="--time"} -->

**Shows the refresh schedule.** Reports the timer and the last and next refresh times. See [refresh.timer](https://snapcraft.io/docs/how-to-guides/manage-snaps/manage-updates/#refresh-timer).

### Update one snap
<!-- {: .-snippet} -->

```sh
sudo snap refresh vlc
```
<!-- {: data-highlight="snap refresh vlc"} -->

**Targets a single snap.** A named refresh still works while that snap is held. See [If snaps are specified](https://snapcraft.io/docs/how-to-guides/manage-snaps/manage-updates/#if-snaps-are-specified).

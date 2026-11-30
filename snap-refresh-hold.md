---
title: How to pause snap updates
link_title: Pause snap updates
subtitle: Hold and unhold refreshes
logo: { src: /assets/logos/snapcraft.svg }
category: Package managers
layout: snippet
parent: /snap
description: "Run `snap refresh --hold firefox` to pause a snap's updates indefinitely, or `snap refresh --hold=24h firefox` for a day."
last_verified_with: "snapd 2.78 (Ubuntu 24.04)."
created_at: 2026-11-29
updated: 2026-11-29
links:
  - title: Pause or stop automatic updates
    url: https://snapcraft.io/docs/how-to-guides/manage-snaps/manage-updates/#pause-or-stop-automatic-updates
  - title: Snap cheatsheet
    url: /snap
---

## Pause updates
<!-- {: .-snippets} -->

### Hold indefinitely
<!-- {: .-snippet} -->

```sh
snap refresh --hold firefox
```
<!-- {: data-highlight="--hold"} -->

**Holds until further notice.** With no duration, `--hold` means `forever`. See [Pause or stop automatic updates](https://snapcraft.io/docs/how-to-guides/manage-snaps/manage-updates/#pause-or-stop-automatic-updates).

### Hold for a day
<!-- {: .-snippet} -->

```sh
snap refresh --hold=24h firefox
```
<!-- {: data-highlight="--hold=24h"} -->

**Postpones one snap's updates.** Units are seconds, minutes, or hours. See [Pause or stop automatic updates](https://snapcraft.io/docs/how-to-guides/manage-snaps/manage-updates/#pause-or-stop-automatic-updates).

### Hold every snap
<!-- {: .-snippet} -->

```sh
snap refresh --hold=24h
```
<!-- {: data-highlight="snap refresh --hold=24h"} -->

**Holds all automatic refreshes.** With no snap named, manual refreshes still proceed. See [If no snaps are specified](https://snapcraft.io/docs/how-to-guides/manage-snaps/manage-updates/#if-no-snaps-are-specified).

### Resume updates
<!-- {: .-snippet} -->

```sh
snap refresh --unhold firefox
```
<!-- {: data-highlight="--unhold"} -->

**Removes a named hold.** Without a snap name, `--unhold` releases all snaps. See [Remove a hold](https://snapcraft.io/docs/how-to-guides/manage-snaps/manage-updates/#remove-a-hold).

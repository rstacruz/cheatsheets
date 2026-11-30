---
title: How to update Flatpak apps
link_title: Update Flatpak apps
subtitle: Refresh apps and runtimes
logo: { set: icon-park-outline, name: app-store }
category: Package managers
layout: snippet
parent: /flatpak
description: "Run `flatpak update` to refresh all installed apps, runtimes, and extensions from their configured remotes."
created_at: 2026-11-29
updated: 2026-11-29
last_verified_with: "Flatpak 1.18.4."
tier: t3
links:
  - title: flatpak update
    url: https://docs.flatpak.org/en/latest/flatpak-command-reference.html#flatpak-update
---

## Update
<!-- {: .-snippets} -->

### All apps
<!-- {: .-snippet} -->

```bash
flatpak update
```
<!-- {: data-highlight="flatpak update"} -->

**Updates everything.** Installed apps, runtimes, and extensions refresh from their remotes. See [flatpak update](https://docs.flatpak.org/en/latest/flatpak-command-reference.html#flatpak-update).

### One app
<!-- {: .-snippet} -->

```bash
flatpak update org.gimp.GIMP
```
<!-- {: data-highlight="org.gimp.GIMP"} -->

**Updates one app.** Pass an app ID to limit the update to that ref. See [flatpak update](https://docs.flatpak.org/en/latest/flatpak-command-reference.html#flatpak-update).

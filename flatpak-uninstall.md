---
title: How to uninstall a Flatpak app
link_title: Uninstall a Flatpak app
subtitle: Remove apps and unused runtimes
logo: { set: icon-park-outline, name: app-store }
category: Package managers
layout: snippet
parent: /flatpak
description: "Run `flatpak uninstall org.gimp.GIMP` to remove an app, or `flatpak uninstall --unused` to remove unused runtimes."
created_at: 2026-11-29
updated: 2026-11-29
last_verified_with: "Flatpak 1.18.4."
tier: t3
links:
  - title: flatpak uninstall
    url: https://docs.flatpak.org/en/latest/flatpak-command-reference.html#flatpak-uninstall
---

## Remove
<!-- {: .-snippets} -->

### An app
<!-- {: .-snippet} -->

```bash
flatpak uninstall org.gimp.GIMP
```
<!-- {: data-highlight="flatpak uninstall"} -->

**Removes the app.** `--delete-data` also discards the app's saved data. See [flatpak uninstall](https://docs.flatpak.org/en/latest/flatpak-command-reference.html#flatpak-uninstall).

### Unused runtimes
<!-- {: .-snippet} -->

```bash
flatpak uninstall --unused
```
<!-- {: data-highlight="--unused"} -->

**Frees disk space.** Deletes runtimes that no installed app needs. See [flatpak uninstall](https://docs.flatpak.org/en/latest/flatpak-command-reference.html#flatpak-uninstall).

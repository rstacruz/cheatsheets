---
title: How to list installed Flatpak apps
link_title: List Flatpak apps
subtitle: Inspect apps and shared runtimes
logo: { set: icon-park-outline, name: app-store }
category: Package managers
layout: snippet
parent: /flatpak
description: "Run `flatpak list --app` to print installed apps with IDs, versions, branches, and installations, or `flatpak list --runtime` for runtimes."
created_at: 2026-11-29
updated: 2026-11-29
last_verified_with: "Flatpak 1.18.4."
tier: t3
links:
  - title: flatpak list
    url: https://docs.flatpak.org/en/latest/flatpak-command-reference.html#flatpak-list
---

## List
<!-- {: .-snippets} -->

### Apps
<!-- {: .-snippet} -->

```bash
flatpak list --app
```
<!-- {: data-highlight="--app"} -->

**Lists installed apps.** Prints names, IDs, versions, branches, and installations. See [flatpak list](https://docs.flatpak.org/en/latest/flatpak-command-reference.html#flatpak-list).

### Runtimes
<!-- {: .-snippet} -->

```bash
flatpak list --runtime
```
<!-- {: data-highlight="--runtime"} -->

**Lists shared runtimes.** Runtimes hold libraries that several apps reuse. See [flatpak list](https://docs.flatpak.org/en/latest/flatpak-command-reference.html#flatpak-list).

---
title: How to add the Flathub remote
link_title: Add the Flathub remote
subtitle: Configure the main app source
logo: { set: icon-park-outline, name: app-store }
category: Package managers
layout: snippet
parent: /flatpak
description: "Run `flatpak remote-add --if-not-exists flathub` with the repo URL to add Flathub once, leaving an existing remote untouched."
created_at: 2026-11-29
updated: 2026-11-29
last_verified_with: "Flatpak 1.18.4."
tier: t3
links:
  - title: Flathub setup
    url: https://flathub.org/setup
---

## Remotes
<!-- {: .-snippets} -->

### Add Flathub
<!-- {: .-snippet} -->

```bash
flatpak remote-add --if-not-exists flathub \
  https://dl.flathub.org/repo/flathub.flatpakrepo
```
<!-- {: data-highlight="remote-add"} -->

**Adds Flathub once.** `--if-not-exists` leaves an existing remote untouched. See [Flathub setup](https://flathub.org/setup).

### Verify
<!-- {: .-snippet} -->

```bash
flatpak remotes
```
<!-- {: data-highlight="flatpak remotes"} -->

**Lists configured remotes.** A `flathub` row means the source is ready. See [flatpak remotes](https://docs.flatpak.org/en/latest/flatpak-command-reference.html#flatpak-remotes).

---
title: How to install a Flatpak app
link_title: Install a Flatpak app
subtitle: Install from Flathub by ID
logo: { set: icon-park-outline, name: app-store }
category: Package managers
layout: snippet
parent: /flatpak
description: "Run `flatpak install flathub org.gimp.GIMP` to install an app by ID from Flathub; `flatpak search` prints the available IDs."
created_at: 2026-11-29
updated: 2026-11-29
last_verified_with: "Flatpak 1.18.4."
tier: t3
links:
  - title: flatpak install
    url: https://docs.flatpak.org/en/latest/flatpak-command-reference.html#flatpak-install
---

## Install
<!-- {: .-snippets} -->

### From Flathub
<!-- {: .-snippet} -->

```bash
flatpak install flathub org.gimp.GIMP
```
<!-- {: data-highlight="flatpak install"} -->

**Installs by app ID.** The remote comes first; `flatpak search` prints IDs. See [flatpak install](https://docs.flatpak.org/en/latest/flatpak-command-reference.html#flatpak-install).

### From a bundle
<!-- {: .-snippet} -->

```bash
flatpak install --bundle app.flatpak
```
<!-- {: data-highlight="--bundle"} -->

**Installs a local file.** `--bundle` reads one `.flatpak` file without adding a remote. See [flatpak install](https://docs.flatpak.org/en/latest/flatpak-command-reference.html#flatpak-install).

---
title: How to change Flatpak app permissions
link_title: Flatpak app permissions
subtitle: Grant and revoke sandbox access
logo: { set: icon-park-outline, name: app-store }
category: Package managers
layout: snippet
parent: /flatpak
description: "Use `flatpak override --user --filesystem=xdg-documents` to grant folder access; append `:ro` for read-only."
created_at: 2026-11-29
updated: 2026-11-29
last_verified_with: "Flatpak 1.18.4."
tier: t3
links:
  - title: Sandbox permissions
    url: https://docs.flatpak.org/en/latest/sandbox-permissions.html
---

## Permissions
<!-- {: .-snippets} -->

### Grant a folder
<!-- {: .-snippet} -->

```bash
flatpak override --user \
  --filesystem=xdg-documents org.gimp.GIMP
```
<!-- {: data-highlight="--filesystem=xdg-documents"} -->

**Grants folder access.** Add `:ro` to expose the folder read-only. See [Filesystem access](https://docs.flatpak.org/en/latest/sandbox-permissions.html#filesystem-access).

### Revoke a socket
<!-- {: .-snippet} -->

```bash
flatpak override --user --nosocket=wayland \
  org.gimp.GIMP
```
<!-- {: data-highlight="--nosocket=wayland"} -->

**Blocks a socket.** The app loses access to the Wayland socket. See [Standard permissions](https://docs.flatpak.org/en/latest/sandbox-permissions.html#standard-permissions).

### Show permissions
<!-- {: .-snippet} -->

```bash
flatpak info --show-permissions org.gimp.GIMP
```
<!-- {: data-highlight="--show-permissions"} -->

**Shows sandbox access.** Lists sockets, devices, and filesystem paths for one app. See [flatpak info](https://docs.flatpak.org/en/latest/flatpak-command-reference.html#flatpak-info).

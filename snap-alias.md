---
title: How to create a snap alias
link_title: Create a snap alias
subtitle: Add a local command name
logo: { src: /assets/logos/snapcraft.svg }
category: Package managers
layout: snippet
parent: /snap
description: "Run `sudo snap alias vlc my-vlc` to add a local command name; both `my-vlc` and the original `vlc` keep working."
last_verified_with: "snapd 2.78 (Ubuntu 24.04)."
created_at: 2026-11-29
updated: 2026-11-29
links:
  - title: Apps and aliases
    url: https://snapcraft.io/docs/how-to-guides/manage-snaps/apps-and-aliases/
  - title: Snap cheatsheet
    url: /snap
---

## Manage aliases
<!-- {: .-snippets} -->

### Add a manual alias
<!-- {: .-snippet} -->

```sh
sudo snap alias vlc my-vlc
```
<!-- {: data-highlight="snap alias"} -->

**Adds a local command.** Both `my-vlc` and the original `vlc` keep working. See [Manual aliases](https://snapcraft.io/docs/how-to-guides/manage-snaps/apps-and-aliases/#manual-aliases).

### List aliases
<!-- {: .-snippet} -->

```sh
snap aliases lxd
```
<!-- {: data-highlight="snap aliases"} -->

**Shows each alias.** The output lists its target app and whether it is enabled. See [Apps and aliases](https://snapcraft.io/docs/how-to-guides/manage-snaps/apps-and-aliases/#apps-and-aliases).

### Remove an alias
<!-- {: .-snippet} -->

```sh
sudo snap unalias my-vlc
```
<!-- {: data-highlight="snap unalias"} -->

**Removes a chosen alias.** Pass an alias or a snap name; the latter disables all its aliases. See [Manual aliases](https://snapcraft.io/docs/how-to-guides/manage-snaps/apps-and-aliases/#manual-aliases).

### Resolve a conflict
<!-- {: .-snippet} -->

```sh
sudo snap prefer lxd
```
<!-- {: data-highlight="snap prefer"} -->

**Enables one snap's aliases.** Use it when two snaps expose the same alias. See [Apps and aliases](https://snapcraft.io/docs/how-to-guides/manage-snaps/apps-and-aliases/#apps-and-aliases).

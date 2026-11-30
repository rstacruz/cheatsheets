---
title: How to back up snap data
link_title: Back up snap data
subtitle: Save and restore a snapshot
logo: { src: /assets/logos/snapcraft.svg }
category: Package managers
layout: snippet
parent: /snap
description: "Run `sudo snap save` to back up data for every installed snap; stop their services first for a consistent copy."
last_verified_with: "snapd 2.78 (Ubuntu 24.04)."
created_at: 2026-11-29
updated: 2026-11-29
links:
  - title: Create data snapshots
    url: https://snapcraft.io/docs/how-to-guides/manage-snaps/create-data-snapshots/
  - title: Snap cheatsheet
    url: /snap
---

## Back up snap data
<!-- {: .-snippets} -->

### Save every snap
<!-- {: .-snippet} -->

```sh
sudo snap save
```
<!-- {: data-highlight="snap save"} -->

**Saves all snap data.** Stop each snap's services first for a consistent copy. See [Generating a snapshot](https://snapcraft.io/docs/how-to-guides/manage-snaps/create-data-snapshots/#generating-a-snapshot).

### Save one snap
<!-- {: .-snippet} -->

```sh
sudo snap save vlc
```
<!-- {: data-highlight="snap save vlc"} -->

**Saves a single snap.** Only the named snap's data is included in the new set. See [Generating a snapshot](https://snapcraft.io/docs/how-to-guides/manage-snaps/create-data-snapshots/#generating-a-snapshot).

### List saved sets
<!-- {: .-snippet} -->

```sh
snap saved
```
<!-- {: data-highlight="snap saved"} -->

**Finds a snapshot ID.** The `Set` column holds the ID used by `snap restore`. See [Generating a snapshot](https://snapcraft.io/docs/how-to-guides/manage-snaps/create-data-snapshots/#generating-a-snapshot).

### Restore a set
<!-- {: .-snippet} -->

```sh
sudo snap restore 30
```
<!-- {: data-highlight="snap restore"} -->

**Restores saved data.** This overwrites current configuration and revision data. See [Restoring a snapshot](https://snapcraft.io/docs/how-to-guides/manage-snaps/create-data-snapshots/#restoring-a-snapshot).

### Export a snapshot
<!-- {: .-snippet} -->

```sh
sudo snap export-snapshot 30 snap.zip
```
<!-- {: data-highlight="snap export-snapshot"} -->

**Writes a portable archive.** Import it elsewhere with `snap import-snapshot`. See [Exporting and importing a snapshot](https://snapcraft.io/docs/how-to-guides/manage-snaps/create-data-snapshots/#exporting-and-importing-a-snapshot).

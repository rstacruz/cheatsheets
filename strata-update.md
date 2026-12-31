---
title: How to update Strata engines
link_title: Update Strata engines
subtitle: Check, install, and roll back
logo: { set: icon-park-outline, name: download }
category: Apps
layout: snippet
parent: /strata
description: 'Run `strata update --check` to preview engine changes, then `strata update` to install them; scripts add `--stop-model --start-again`.'
last_verified_with: "Strata 0.2.29."
last_verified_at: 2026-12-09
created_at: 2026-12-09
updated: 2026-12-09
links:
  - title: Update guide
    url: https://github.com/Niko1221/Strata/blob/main/docs/INSTALL.md#updating
  - title: Strata releases
    url: https://github.com/Niko1221/Strata/releases/latest
  - title: Strata cheatsheet
    url: ./strata
---

## Updating Strata
<!-- {: .-snippets} -->

### Check first
<!-- {: .-snippet} -->

```bash
strata update --check
```
<!-- {: data-highlight="--check"} -->

**Reads the signed feed.** It reports what would change without installing anything. See [Update guide](https://github.com/Niko1221/Strata/blob/main/docs/INSTALL.md#updating).

### Install an update
<!-- {: .-snippet} -->

```bash
strata update
```
<!-- {: data-highlight="strata update"} -->

**Installs the new engine.** With a model loaded, Strata asks before stopping it and offers to start it again. See [Update guide](https://github.com/Niko1221/Strata/blob/main/docs/INSTALL.md#updating).

### Script an update
<!-- {: .-snippet} -->

```bash
strata update --yes --stop-model \
  --start-again
```
<!-- {: data-highlight="--stop-model; --start-again"} -->

**Allows an unattended restart.** `--yes` alone never stops a loaded model. See [Update guide](https://github.com/Niko1221/Strata/blob/main/docs/INSTALL.md#updating).

### Roll back
<!-- {: .-snippet} -->

```bash
strata components rollback
```
<!-- {: data-highlight="strata components rollback"} -->

**Returns to the previous engine.** It switches back to the version the last update kept. See [Update guide](https://github.com/Niko1221/Strata/blob/main/docs/INSTALL.md#updating).

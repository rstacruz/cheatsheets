---
title: How to update the ARTEX Docker stack without losing data
link_title: Update ARTEX Docker stack
subtitle: Upgrade images, keep data volumes
description: 'Run `./update.sh` for a checkout, or pull the build-only GHCR images then `up -d`; pgdata, data/, keys/ and skills/ survive the upgrade.'
layout: snippet
category: Security
parent: /artex
last_verified_with: "ARTEX 0.7.2."
created_at: 2026-12-15
updated: 2026-12-15
last_verified_at: 2026-12-15
links:
  - title: Updating and upgrading
    url: https://github.com/BaaRai/ARTEX/blob/main/README.md#updating-and-upgrading
  - title: Operations
    url: https://github.com/BaaRai/ARTEX/blob/main/docs/OPS.md
---

## Updating ARTEX
<!-- {: .-snippets} -->

### Back up before upgrading
<!-- {: .-snippet} -->

```bash
scripts/backup.sh --with-data
```
<!-- {: data-highlight="--with-data"} -->

**Takes a pre-upgrade dump.** Migrations are forward-only, so this dump is the only way back; copy `keys/` separately too. See [Updating and upgrading](https://github.com/BaaRai/ARTEX/blob/main/README.md#updating-and-upgrading).

### Update from a checkout
<!-- {: .-snippet} -->

```bash
./update.sh
```
<!-- {: data-highlight="./update.sh"} -->

**Rebuilds console, runner and sandbox.** The script optionally pulls, then rebuilds all images so per-task worker and egress images stay current. See [Updating and upgrading](https://github.com/BaaRai/ARTEX/blob/main/README.md#updating-and-upgrading).

### Update the prebuilt stack
<!-- {: .-snippet} -->

```bash
docker compose -f docker-compose.ghcr.yml \
  --profile build-only pull
docker compose -f docker-compose.ghcr.yml up -d
```
<!-- {: data-highlight="build-only pull"} -->

**Pulls program and sandbox images.** `pgdata`, `./data`, `./keys` and `./skills` are untouched; restarting applies the embedded migrations. See [Updating and upgrading](https://github.com/BaaRai/ARTEX/blob/main/README.md#updating-and-upgrading).

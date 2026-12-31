---
title: How to update the ARTEX Docker stack without losing data
link_title: Update ARTEX Docker stack
subtitle: Upgrade images, keep data volumes
description: 'Run `./update.sh` for a checkout, or pull the build-only GHCR images then `up -d`; pgdata, data/, keys/ and skills/ survive the upgrade.'
layout: snippet
category: Security
parent: /artex
last_verified_with: "ARTEX 0.7.2."
created_at: 2026-12-17
updated: 2026-12-17
last_verified_at: 2026-12-17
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

**Takes a pre-upgrade dump.** Needs a checkout; copy `keys/` too, and copy `data/` on Docker Desktop (it lives in a named volume). See [Updating and upgrading](https://github.com/BaaRai/ARTEX/blob/main/README.md#updating-and-upgrading).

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
export ARTEX_IMAGE_TAG=v0.7.2
docker compose -f docker-compose.ghcr.yml \
  --profile build-only pull
docker compose -f docker-compose.ghcr.yml up -d
```
<!-- {: data-highlight="ARTEX_IMAGE_TAG; build-only pull"} -->

**Updates tag and sandbox images.** Set `ARTEX_IMAGE_TAG` first; it defaults to `0.7.1`. `pgdata`, `./data` and `./keys` survive; restarting applies embedded migrations. See [Updating and upgrading](https://github.com/BaaRai/ARTEX/blob/main/README.md#updating-and-upgrading).

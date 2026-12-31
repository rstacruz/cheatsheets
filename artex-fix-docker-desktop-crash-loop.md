---
title: How to fix ARTEX crash-looping on Docker Desktop
link_title: Fix the Desktop crash loop
subtitle: Isolation self-test fails on binds
description: 'Start with `docker compose -f docker-compose.yml -f docker-compose.desktop.yml up -d` so data and keys live in named volumes Docker can lock down.'
layout: snippet
category: Security
parent: /artex
last_verified_with: "ARTEX 0.7.2."
created_at: 2026-12-17
updated: 2026-12-17
last_verified_at: 2026-12-17
links:
  - title: Docker Desktop overlay
    url: https://github.com/BaaRai/ARTEX/blob/main/README.md#docker-desktop-on-windows-and-macos
  - title: Install guide
    url: https://github.com/BaaRai/ARTEX/blob/main/INSTALL.md
---

## Docker Desktop crash loop
<!-- {: .-snippets} -->

### Migrate an existing install
<!-- {: .-snippet} -->

```bash
docker compose -f docker-compose.yml \
  -f docker-compose.desktop.yml \
  create artex
docker compose -f docker-compose.yml \
  -f docker-compose.desktop.yml \
  cp ./keys/. artex:/app/keys
docker compose -f docker-compose.yml \
  -f docker-compose.desktop.yml \
  cp ./data/. artex:/app/data
```
<!-- {: data-highlight="cp ./keys/.; cp ./data/."} -->

**Seeds keys and data volumes.** Seed both before the first `up`, or a database with sealed secrets refuses to start; GHCR uses `-f docker-compose.ghcr.yml`. See [Docker Desktop](https://github.com/BaaRai/ARTEX/blob/main/README.md#docker-desktop-on-windows-and-macos).

### Start with the Desktop overlay
<!-- {: .-snippet} -->

#### Checkout

```bash
docker compose build artex artex-runner
docker compose --profile build-only build \
  artex-worker artex-egress-proxy
docker compose -f docker-compose.yml \
  -f docker-compose.desktop.yml up -d
```
<!-- {: data-highlight="docker-compose.desktop.yml"} -->

#### Prebuilt

```bash
docker compose -f docker-compose.ghcr.yml \
  --profile build-only pull
docker compose -f docker-compose.ghcr.yml \
  -f docker-compose.desktop.yml up -d
```
<!-- {: data-highlight="docker-compose.ghcr.yml"} -->

**Swaps binds for named volumes.** Desktop mounts defeat the isolation self-test (`self-test failed` in the logs); volumes inside the VM pass it. See [Docker Desktop overlay](https://github.com/BaaRai/ARTEX/blob/main/README.md#docker-desktop-on-windows-and-macos).

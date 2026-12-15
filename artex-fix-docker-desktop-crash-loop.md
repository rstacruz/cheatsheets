---
title: How to fix ARTEX crash-looping on Docker Desktop
link_title: Fix the Desktop crash loop
subtitle: Isolation self-test fails on binds
description: 'Start with `docker compose -f docker-compose.yml -f docker-compose.desktop.yml up -d` so data and keys live in named volumes Docker can lock down.'
layout: snippet
category: Security
parent: /artex
last_verified_with: "ARTEX 0.7.2."
created_at: 2026-12-15
updated: 2026-12-15
last_verified_at: 2026-12-15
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

**Seeds keys and data volumes.** Seed `keys` and `data` before the first `up`, or a database holding sealed secrets refuses to start. See [Docker Desktop overlay](https://github.com/BaaRai/ARTEX/blob/main/README.md#docker-desktop-on-windows-and-macos).

### Start with the Desktop overlay
<!-- {: .-snippet} -->

```bash
docker compose build artex artex-runner
docker compose --profile build-only build \
  artex-worker artex-egress-proxy
docker compose -f docker-compose.yml \
  -f docker-compose.desktop.yml up -d
```
<!-- {: data-highlight="docker-compose.desktop.yml"} -->

**Swaps binds for named volumes.** Desktop mounts defeat the isolation self-test (`self-test failed` in the logs); volumes inside the VM pass it. See [Docker Desktop overlay](https://github.com/BaaRai/ARTEX/blob/main/README.md#docker-desktop-on-windows-and-macos).

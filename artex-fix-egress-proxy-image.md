---
title: 'How to fix "No such image: artex-egress-proxy:local" in ARTEX'
link_title: Fix missing egress-proxy image
subtitle: Build the sandbox images
description: 'Run `docker compose --profile build-only build artex-worker artex-egress-proxy` to build the per-task images a plain `docker compose up -d --build` skips.'
layout: snippet
category: Security
parent: /artex
last_verified_with: "ARTEX 0.7.2."
created_at: 2026-12-15
updated: 2026-12-15
last_verified_at: 2026-12-15
links:
  - title: Sandbox
    url: https://github.com/BaaRai/ARTEX/blob/main/docs/SANDBOX.md
  - title: Installation
    url: https://github.com/BaaRai/ARTEX/blob/main/README.md#installation
---

## Missing sandbox image
<!-- {: .-snippets} -->

### Build the sandbox images
<!-- {: .-snippet} -->

```bash
docker compose build artex artex-runner
docker compose --profile build-only build \
  artex-worker artex-egress-proxy
docker compose up -d
```
<!-- {: data-highlight="--profile build-only"} -->

**Builds the build-only images.** Worker and egress services are build-only: the runner starts one of each per task, so a plain `up --build` skips them. See [Sandbox](https://github.com/BaaRai/ARTEX/blob/main/docs/SANDBOX.md).

### Pull the prebuilt images
<!-- {: .-snippet} -->

```bash
docker compose -f docker-compose.ghcr.yml \
  --profile build-only pull
docker compose -f docker-compose.ghcr.yml up -d
```
<!-- {: data-highlight="build-only pull"} -->

**Pulls published sandbox images.** Use this instead of building when you run the prebuilt `docker-compose.ghcr.yml` stack. See [Installation](https://github.com/BaaRai/ARTEX/blob/main/README.md#installation).

---
title: How to find the ARTEX setup token and log in
link_title: Find the ARTEX setup token
subtitle: First-login console claim token
description: 'Run `docker compose logs artex | grep "Setup token"` for the one-time token, then open http://localhost:8787/setup and set the console password.'
layout: snippet
category: Security
parent: /artex
last_verified_with: "ARTEX 0.7.2."
created_at: 2026-12-17
updated: 2026-12-17
last_verified_at: 2026-12-17
links:
  - title: Install guide
    url: https://github.com/BaaRai/ARTEX/blob/main/INSTALL.md
  - title: Quick start
    url: https://github.com/BaaRai/ARTEX/blob/main/README.md#quick-start
---

## First login
<!-- {: .-snippets} -->

### Get the setup token
<!-- {: .-snippet} -->

```bash
docker compose logs artex | grep "Setup token"
```
<!-- {: data-highlight="Setup token"} -->

**Prints the one-time token.** It appears only at startup; remove it before sharing logs. GHCR stacks add `-f docker-compose.ghcr.yml`. See [Install guide](https://github.com/BaaRai/ARTEX/blob/main/INSTALL.md).

### Verify health, then log in
<!-- {: .-snippet} -->

```bash
curl -sS http://127.0.0.1:8787/api/health
```
<!-- {: data-highlight="/api/health"} -->

**Confirms the console answers.** Open http://localhost:8787/setup, paste the token, and choose the console password; health needs no session and returns `{"ok":true}`. See [Install guide](https://github.com/BaaRai/ARTEX/blob/main/INSTALL.md).

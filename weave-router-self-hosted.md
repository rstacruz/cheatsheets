---
title: How to self-host Weave Router
link_title: Self-host Weave Router
subtitle: Run the router yourself
logo: { src: /assets/logos/weave-router.svg }
category: Agents
layout: snippet
parent: /weave-router
description: 'Clone weave-os/router, add a provider key to `.env.local`, then run `make full-setup` for a local router at `localhost:8080`.'
last_verified_with: "Weave Router 0.2.44, @weave-os/router 0.2.44."
created_at: 2026-12-13
updated: 2026-12-13
links:
  - title: Self-hosted production router
    url: https://github.com/weave-os/router/blob/main/docs/SELF_HOSTED.md
  - title: Weave Router cheatsheet
    url: ./weave-router
---

## Self-hosting
<!-- {: .-snippets} -->

### Run the local stack
<!-- {: .-snippet} -->

```bash
git clone https://github.com/weave-os/router.git
cd router
echo 'OPENROUTER_API_KEY=sk-or-v1-...' \
  >> .env.local
echo 'ROUTER_ADMIN_PASSWORD=replace-me' \
  >> .env.local
make full-setup
```
<!-- {: data-highlight="make full-setup"} -->

**Starts router and Postgres locally.** Needs Docker, Go 1.26+, and a provider key; setup prints the `rk_` key (dashboard `/ui/`). The classifier is a stub: local dev only, never deploy it. See [run it yourself](https://github.com/weave-os/router#run-it-yourself).

### Connect tools to localhost
<!-- {: .-snippet} -->

```bash
# self-hosted router at localhost:8080
npx @weave-os/router --codex --local
```
<!-- {: data-highlight="--local"} -->

**Points tools at localhost:8080.** Cursor cannot use it: Cursor calls the base URL from its own servers, so use the hosted router or a public URL there. See the [installation guide](https://github.com/weave-os/router/blob/main/install/README.md).

### Go to production
<!-- {: .-snippet} -->

```bash
docker compose \
  -f deploy/selfhosted/docker-compose.yml up -d
curl http://127.0.0.1:8080/readyz
```
<!-- {: data-highlight="deploy/selfhosted/docker-compose.yml"} -->

**Uses the pinned production graph.** Fill `deploy/selfhosted/.env` with `DATABASE_URL`, `EXTERNAL_KEY_ENCRYPTION_KEY`, `ROUTER_ADMIN_PASSWORD`, and a provider key; put a TLS proxy in front of `127.0.0.1:8080`. See the [self-hosted guide](https://github.com/weave-os/router/blob/main/docs/SELF_HOSTED.md).

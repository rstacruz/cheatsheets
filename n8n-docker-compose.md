---
title: How to run n8n with Docker Compose
link_title: n8n Docker Compose
subtitle: Self-host with a Compose stack
logo: { src: /assets/logos/n8n.svg }
category: Devops
layout: snippet
parent: /n8n
description: 'Run `curl -fsSL https://get.n8n.io | sh` to generate an n8n Compose file and start the editor on port 5678.'
last_verified_with: "n8n 3.4.1."
created_at: 2026-12-02
updated: 2026-12-02
links:
  - title: One-line setup
    url: https://docs.n8n.io/deploy/host-n8n/install-options/one-line-setup
  - title: Install using Docker Compose
    url: https://docs.n8n.io/deploy/host-n8n/install-options/install-using-docker-compose
  - title: n8n cheatsheet
    url: /n8n
---

## Docker Compose setup
<!-- {: .-snippets} -->

### Set up the stack
<!-- {: .-snippet} -->

```bash
curl -fsSL https://get.n8n.io | sh
```
<!-- {: data-highlight="get.n8n.io"} -->

**Creates the project.** It writes `./n8n/compose.yml` and `./n8n/.env` with generated secrets, then starts the services. See [one-line setup](https://docs.n8n.io/deploy/host-n8n/install-options/one-line-setup).

### Start and stop
<!-- {: .-snippet} -->

```bash
# start in the background
docker compose -f ./n8n/compose.yml up -d
```
<!-- {: data-highlight="up -d"} -->

```bash
# stop the stack
docker compose -f ./n8n/compose.yml down
```
<!-- {: data-highlight="down"} -->

**Controls the stack.** `docker compose ps` shows service health. See [Docker Compose install](https://docs.n8n.io/deploy/host-n8n/install-options/install-using-docker-compose).

### Check it is up
<!-- {: .-snippet} -->

```bash
curl -sf http://localhost:5678/healthz
```
<!-- {: data-highlight="/healthz"} -->

**Checks readiness.** The editor also opens at `http://localhost:5678`. See [Docker Compose install](https://docs.n8n.io/deploy/host-n8n/install-options/install-using-docker-compose).

### Upgrade
<!-- {: .-snippet} -->

```bash
curl -fsSL https://get.n8n.io | \
  sh -s -- --upgrade
```
<!-- {: data-highlight="--upgrade"} -->

**Pulls the new release.** The script upgrades Compose services in place. See [one-line setup](https://docs.n8n.io/deploy/host-n8n/install-options/one-line-setup).

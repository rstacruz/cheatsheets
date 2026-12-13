---
title: How to install LangBot with Docker
link_title: LangBot Docker install
subtitle: Self-host with Docker Compose
logo: { set: icon-park-outline, name: robot-one }
category: Agents
layout: snippet
parent: /langbot
description: 'Run `docker compose --profile all up -d` in the LangBot `docker` directory to start LangBot and open its dashboard on port 5300.'
last_verified_with: "LangBot 4.12.2, lbctl 0.6.12."
created_at: 2026-12-13
updated: 2026-12-13
last_verified_at: 2026-12-13
fragments:
  - "docker compose"
  - "--profile all"
  - "up -d"
  - "localhost:5300"
  - "LangBot/docker"
  - "rockchin/langbot"
  - "git clone"
  - "pull"
  - "down"
  - "5300"
  - "latest"
  - "compose.yaml"
intro: |
  LangBot runs under Docker Compose with one profile flag. This sheet covers starting, opening, updating, and stopping the stack.
links:
  - title: Docker deployment
    url: https://langbot.app/docs/en/deploy/langbot/docker
  - title: Manage with lbctl
    url: https://langbot.app/docs/en/deploy/lbctl
---

## Docker install
<!-- {: .-snippets} -->

### Start LangBot
<!-- {: .-snippet} -->

```bash
git clone https://github.com/langbot-app/LangBot
cd LangBot/docker
docker compose --profile all up -d
```
<!-- {: data-highlight="docker compose"} -->

**Starts LangBot with Compose.** The `all` profile launches the core, plugin runtime, and Box services together. See [Docker deployment](https://langbot.app/docs/en/deploy/langbot/docker).

### Open the dashboard
<!-- {: .-snippet} -->

```bash
curl -sI http://localhost:5300 | head -1
```
<!-- {: data-highlight="localhost:5300"} -->

**Opens the web dashboard.** Create the administrator account on first visit, then add a model and a bot before sending a test message. See [Docker deployment](https://langbot.app/docs/en/deploy/langbot/docker#4-open-the-dashboard).

### Update the images
<!-- {: .-snippet} -->

```bash
cd LangBot/docker
docker compose --profile all pull
docker compose --profile all up -d
```
<!-- {: data-highlight="pull; up -d"} -->

**Updates to the latest images.** Pull refreshes every service in the profile; `up -d` recreates only those whose image changed. See [Docker deployment](https://langbot.app/docs/en/deploy/langbot/docker).

### Stop LangBot
<!-- {: .-snippet} -->

```bash
docker compose --profile all down
```
<!-- {: data-highlight="down"} -->

**Stops the Compose stack.** Data in the `data` bind mount survives a `down`; only containers and networks are removed. See [Docker deployment](https://langbot.app/docs/en/deploy/langbot/docker).

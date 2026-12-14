---
title: How to run a Compose file with Podman
link_title: Podman Compose
subtitle: Run Compose files unchanged
logo: { src: /assets/logos/podman.svg }
category: Containers
layout: snippet
parent: /podman
description: "Run `podman compose up -d` to start a Compose file; Podman delegates to podman-compose or docker-compose."
last_verified_with: "Podman 6.2.1."
created_at: 2026-12-14
updated: 2026-12-14
links:
  - title: podman compose
    url: https://docs.podman.io/en/latest/markdown/podman-compose.1.html
---

## Compose files
<!-- {: .-snippets} -->

### Start the stack

<!-- {: .-snippet} -->

```bash
podman compose up -d
podman compose ps
```
<!-- {: data-highlight="podman compose up"} -->

**Runs the Compose file as-is.** Podman forwards the command to your configured provider, either `podman-compose` or `docker-compose`. See [podman compose](https://docs.podman.io/en/latest/markdown/podman-compose.1.html).

### Choose the provider

<!-- {: .-snippet} -->

#### `~/.config/containers/containers.conf`

```ini
[engine]
compose_providers = ["podman-compose"]
```
<!-- {: data-highlight="compose_providers"} -->

**Selects the provider binary.** Set `compose_providers` in `~/.config/containers/containers.conf` when `podman compose` picks the wrong tool. See [podman compose](https://docs.podman.io/en/latest/markdown/podman-compose.1.html).

### Tear it down

<!-- {: .-snippet} -->

```bash
podman compose down -v
```
<!-- {: data-highlight="podman compose down"} -->

**Removes containers and volumes.** The `-v` flag also drops the named volumes Compose created, which a plain `down` keeps. See [podman compose](https://docs.podman.io/en/latest/markdown/podman-compose.1.html).

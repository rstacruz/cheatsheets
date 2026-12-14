---
title: How Podman differs from the Docker CLI
link_title: Podman vs Docker
subtitle: Rootless, daemonless container CLI
logo: { src: /assets/logos/podman.svg }
category: Containers
layout: snippet
parent: /podman
description: "Run `podman run` with no daemon, pull with `podman pull docker.io/library/nginx`, or build with `podman build --manifest`."
last_verified_with: "Podman 6.2.1."
created_at: 2026-12-14
updated: 2026-12-14
links:
  - title: Podman documentation
    url: https://docs.podman.io/
---

## Differences
<!-- {: .-snippets} -->

### No daemon

<!-- {: .-snippet} -->

```bash
podman run -d --name web docker.io/library/nginx
```
<!-- {: data-highlight="podman run"} -->

**Runs without a daemon.** Podman forks the container as your user; no `dockerd` to install or restart. See [podman run](https://docs.podman.io/en/latest/markdown/podman-run.1.html).

### Fully qualified image names

<!-- {: .-snippet} -->

```bash
podman pull docker.io/library/nginx
```
<!-- {: data-highlight="docker.io/library/nginx"} -->

**Names the registry explicitly.** `nginx` alone does not resolve unless a short-name alias exists in `registries.conf`. See [podman pull](https://docs.podman.io/en/latest/markdown/podman-pull.1.html).

### Manifest builds replace buildx

<!-- {: .-snippet} -->

```bash
podman build \
  --platform linux/amd64,linux/arm64 \
  --manifest me/app:1.0 .
podman manifest push me/app:1.0
```
<!-- {: data-highlight="--manifest"} -->

**Builds multi-arch without buildx.** `--manifest` assembles the platform images into one manifest list that you push as a single tag. See [podman build](https://docs.podman.io/en/latest/markdown/podman-build.1.html).

### Compose is external

<!-- {: .-snippet} -->

```bash
podman compose up -d
```
<!-- {: data-highlight="podman compose"} -->

**Delegates to a provider binary.** Compose support comes from `podman-compose` or `docker-compose`, selected in `containers.conf`, not from Podman itself. See [podman compose](https://docs.podman.io/en/latest/markdown/podman-compose.1.html).

---
title: How to use Docker tools with rootless Podman
link_title: Podman Docker socket
subtitle: Drive Podman with Docker tools
logo: { src: /assets/logos/podman.svg }
category: Containers
layout: snippet
parent: /podman
description: "Enable `podman.socket`, set `DOCKER_HOST` to the Podman socket, and drive rootless Podman with Docker tools."
last_verified_with: "Podman 6.2.1."
created_at: 2026-12-15
updated: 2026-12-15
links:
  - title: podman system service
    url: https://docs.podman.io/en/latest/markdown/podman-system-service.1.html
---

## Docker socket
<!-- {: .-snippets} -->

### Enable the socket

<!-- {: .-snippet} -->

```bash
systemctl --user enable --now \
  podman.socket
```
<!-- {: data-highlight="podman.socket"} -->

**Exposes the Docker API.** Socket activation creates the listening socket at `$XDG_RUNTIME_DIR/podman/podman.sock` on first use. See [podman system service](https://docs.podman.io/en/latest/markdown/podman-system-service.1.html).

### Point Docker at it

<!-- {: .-snippet} -->

```bash
export DOCKER_HOST=\
unix://$XDG_RUNTIME_DIR/podman/podman.sock
docker ps
```
<!-- {: data-highlight="DOCKER_HOST"} -->

**Reuses existing Docker tooling.** The `docker` CLI, Compose, and IDEs talk to rootless Podman through the same socket path. See [podman system service](https://docs.podman.io/en/latest/markdown/podman-system-service.1.html).

### Run the service manually

<!-- {: .-snippet} -->

```bash
podman system service --time=0 \
  unix://$XDG_RUNTIME_DIR/podman/podman.sock
```
<!-- {: data-highlight="podman system service"} -->

**Serves without systemd.** Use this in containers or non-systemd shells where socket activation is unavailable. See [podman system service](https://docs.podman.io/en/latest/markdown/podman-system-service.1.html).

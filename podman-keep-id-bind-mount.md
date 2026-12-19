---
title: How to fix bind-mount permissions with Podman
link_title: Podman keep-id permissions
subtitle: Keep your UID in containers
logo: { src: /assets/logos/podman.svg }
category: Containers
layout: snippet
parent: /podman
description: "Use `podman run --userns=keep-id` so bind-mounted files keep your UID instead of mapping to a subuid."
last_verified_with: "Podman 6.2.1."
created_at: 2026-12-15
updated: 2026-12-15
links:
  - title: podman run gets --userns flag
    url: https://docs.podman.io/en/latest/markdown/podman-run.1.html
---

## Bind mounts
<!-- {: .-snippets} -->

### Keep your UID

<!-- {: .-snippet} -->

```bash
podman run -it --userns=keep-id \
  -v "$PWD":/app -w /app \
  docker.io/library/node:24 npm test
```
<!-- {: data-highlight="--userns=keep-id"} -->

**Maps your UID through.** Rootless Podman normally shifts container UIDs into your subuid range, so mounted files look owned by a stranger. See [podman run](https://docs.podman.io/en/latest/markdown/podman-run.1.html#--userns-mode).

### Pick the container UID

<!-- {: .-snippet} -->

```bash
podman run -it \
  --userns=keep-id:uid=1000,gid=1000 \
  -v "$PWD":/app -w /app \
  docker.io/library/node:24 npm test
```
<!-- {: data-highlight="uid=1000; gid=1000"} -->

**Matches a fixed container UID.** Add `uid=` and `gid=` when the image runs as a specific user that must own the mounted files. See [podman run](https://docs.podman.io/en/latest/markdown/podman-run.1.html#--userns-mode).

### In a Quadlet unit

<!-- {: .-snippet} -->

```ini
[Container]
Image=docker.io/library/nginx:1.30-alpine
UserNS=keep-id
```
<!-- {: data-highlight="UserNS=keep-id"} -->

**Uses the unit key instead.** Quadlet spells the same setting `UserNS=`, so a `.container` file needs no CLI flag. See [container units](https://docs.podman.io/en/latest/markdown/podman-container.unit.5.html).

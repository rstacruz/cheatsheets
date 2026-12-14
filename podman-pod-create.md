---
title: How to group containers in a Podman pod
link_title: Podman pods
subtitle: Containers sharing one network
logo: { src: /assets/logos/podman.svg }
category: Containers
layout: snippet
parent: /podman
description: "Create a pod with `podman pod create -p 8080:80`, then run containers with `podman run --pod webpod`; they share localhost."
last_verified_with: "Podman 6.2.1."
created_at: 2026-12-15
updated: 2026-12-15
links:
  - title: podman pod create
    url: https://docs.podman.io/en/latest/markdown/podman-pod-create.1.html
---

## Pods
<!-- {: .-snippets} -->

### Create the pod

<!-- {: .-snippet} -->

```bash
podman pod create --name webpod \
  -p 8080:80
```
<!-- {: data-highlight="podman pod create"} -->

**Owns the shared network namespace.** Ports belong to the pod, so publish them once at creation instead of on each container. See [podman pod create](https://docs.podman.io/en/latest/markdown/podman-pod-create.1.html).

### Add containers

<!-- {: .-snippet} -->

```bash
podman run -d --pod webpod \
  --name app myapp:1.0
```
<!-- {: data-highlight="--pod webpod"} -->

**Joins containers to the pod.** Pass `--pod NAME` at run time; members then reach each other at `localhost` with no extra network setup. See [podman run](https://docs.podman.io/en/latest/markdown/podman-run.1.html).

### Stop the pod

<!-- {: .-snippet} -->

```bash
podman pod stop webpod
podman pod rm webpod
```
<!-- {: data-highlight="podman pod stop"} -->

**Stops every member together.** Stopping the pod stops all of its containers, and removing it removes them too. See [podman pod stop](https://docs.podman.io/en/latest/markdown/podman-pod-stop.1.html).

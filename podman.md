---
title: Podman
seo_title: Podman cheatsheet — commands, flags, examples
description: "Podman commands: run, ps, images, volumes, pods and Quadlet units. Rootless, daemonless reference with examples."
subtitle: Rootless container engine CLI
logo: { src: /assets/logos/podman.svg }
category: Containers
tier: t2
last_verified_with: "Podman 6.2.1."
fragments:
  - "podman run -it"
  - "podman ps -a"
  - "podman pull"
  - "--userns=keep-id"
  - "podman logs -f"
  - "podman exec -it"
  - "podman build -t"
  - "podman compose"
  - "podman pod"
  - "UserNS=keep-id"
  - ".container"
  - "podman volume ls"
  - "podman rmi"
created_at: 2026-12-15
updated: 2026-12-15
last_verified_at: 2026-12-15
keywords:
  - podman run
  - podman compose
  - podman quadlet
  - podman rootless
intro: |
  [Podman](https://podman.io/) is a daemonless, rootless container engine with a Docker-compatible CLI. This reference covers the most commonly used Podman commands.
links:
  - title: Podman documentation
    url: https://docs.podman.io/
  - title: GitHub repository
    url: https://github.com/containers/podman
  - title: Docker CLI cheatsheet
    url: "./docker"
---

## Getting started

### `run` - Start a container

```bash
podman run -it docker.io/library/debian:trixie-slim /bin/bash
podman run -d --name web -p 5000:5000 myapp:1.0
podman run --rm -it -v "$PWD":/app -w /app \
  docker.io/library/node:24 npm test
```
<!-- {: data-highlight="podman run"} -->

#### Options

| Option                           | Description                              |
| -------------------------------- | ---------------------------------------- |
| `-i, --interactive`              | Keep STDIN open                          |
| `-t, --tty`                      | Allocate a pseudo-TTY                    |
| `-d, --detach`                   | Run in the background                    |
| `--rm`                           | Remove the container on exit             |
| `--name NAME`                    | Set the container name                   |
| ---                              | ---                                      |
| `-p, --publish 5000:5000`        | Map a host port to a container port      |
| `-v, --volume "$PWD":/app`       | Bind-mount an absolute path              |
| `-e, --env NAME=hello`           | Set an environment variable              |
| `--env-file .env`                | Read environment variables from a file   |
| ---                              | ---                                      |
| `--userns=keep-id`               | Map your UID into the container          |
| `--pod POD`                      | Run the container in a pod               |
| `--network NETWORK`              | Connect to a network                     |
| `--pull always`                  | `missing` (default), `always`, `never`   |

Creates and starts a container. There is no daemon: the command runs as your user and exits with the container. It pulls missing images automatically.

See: [podman run](https://docs.podman.io/en/latest/markdown/podman-run.1.html)

### `ps` - List containers

#### Running containers

```bash
podman ps
```
<!-- {: data-highlight="podman ps"} -->

#### Include stopped containers

```bash
podman ps -a
```
<!-- {: data-highlight="podman ps"} -->

#### IDs only

```bash
podman ps -q
```
<!-- {: data-highlight="podman ps"} -->

See: [podman ps](https://docs.podman.io/en/latest/markdown/podman-ps.1.html)

### `logs` - Show container logs

#### Follow output

```bash
podman logs -f web
```
<!-- {: data-highlight="podman logs"} -->

#### Last lines

```bash
podman logs --tail 100 web
```
<!-- {: data-highlight="podman logs"} -->

#### Since a duration

```bash
podman logs --since 10m web
```
<!-- {: data-highlight="podman logs"} -->

See: [podman logs](https://docs.podman.io/en/latest/markdown/podman-logs.1.html)

### `exec` - Run a command in a container

```bash
podman exec -it web /bin/bash
podman exec web tail -f log/development.log
```
<!-- {: data-highlight="podman exec"} -->

Runs a command in a running container. Use `-it` for interactive shells.

See: [podman exec](https://docs.podman.io/en/latest/markdown/podman-exec.1.html)

### `stop` and `rm` - Stop and remove containers

#### Stop

```bash
podman stop web
```
<!-- {: data-highlight="podman stop"} -->

#### Remove a stopped container

```bash
podman rm web
```
<!-- {: data-highlight="podman rm"} -->

#### Force-remove a running container

```bash
podman rm -f web
```
<!-- {: data-highlight="podman rm -f"} -->

See: [podman stop](https://docs.podman.io/en/latest/markdown/podman-stop.1.html) and [podman rm](https://docs.podman.io/en/latest/markdown/podman-rm.1.html)

## Images

### `pull` - Download an image

```bash
podman pull docker.io/library/redis:8
podman pull quay.io/podman/hello
podman pull --platform linux/amd64 docker.io/library/redis:8
```
<!-- {: data-highlight="podman pull"} -->

Short names like `redis:8` only resolve when a registry is configured in `registries.conf`; a fully qualified name always works.

See: [podman pull](https://docs.podman.io/en/latest/markdown/podman-pull.1.html)

### `build` - Build an image

```bash
podman build -t myapp:1.0 .
podman build --build-arg APP_HOME=/app -t myapp:1.0 .
podman build --platform linux/amd64,linux/arm64 \
  --manifest myapp:1.0 .
```
<!-- {: data-highlight="podman build"} -->

Builds from a `Containerfile` or `Dockerfile` in the build context. `--manifest` replaces Docker's buildx for multi-platform images; push the manifest to publish.

See: [podman build](https://docs.podman.io/en/latest/markdown/podman-build.1.html)

### `images`, `tag` and `rmi` - Manage local images

#### List images

```bash
podman images
```
<!-- {: data-highlight="podman images"} -->

#### Tag an image

```bash
podman tag myapp:1.0 me/myapp:1.0
```
<!-- {: data-highlight="podman tag"} -->

#### Delete an image

```bash
podman rmi myapp:1.0
```
<!-- {: data-highlight="podman rmi"} -->

See: [podman images](https://docs.podman.io/en/latest/markdown/podman-images.1.html), [podman tag](https://docs.podman.io/en/latest/markdown/podman-tag.1.html), and [podman rmi](https://docs.podman.io/en/latest/markdown/podman-rmi.1.html)

### `push` - Upload an image

```bash
podman login registry.example.com
podman push registry.example.com/myapp:1.0
```
<!-- {: data-highlight="podman push"} -->

The image name determines which registry it is pushed to.

See: [podman push](https://docs.podman.io/en/latest/markdown/podman-push.1.html)

## Volumes, networks and pods

### `volume` - Manage volumes

```bash
podman volume create data
podman volume ls
podman volume inspect data
```
<!-- {: data-highlight="podman volume"} -->

#### Mount with ownership options

```bash
podman run -d --name db \
  -v data:/var/lib/db:U docker.io/library/postgres:17
```
<!-- {: data-highlight="data:/var/lib/db:U"} -->

`:U` chowns the volume to the container user; `:Z` relabels it privately for one container on SELinux hosts.

See: [podman volume](https://docs.podman.io/en/latest/markdown/podman-volume.1.html)

### `network` - Manage networks

```bash
podman network create --subnet 10.89.0.0/24 appnet
podman network ls
podman network inspect appnet
```
<!-- {: data-highlight="podman network"} -->

Containers on a created network resolve each other by name. The default `podman` network has DNS disabled.

See: [podman network](https://docs.podman.io/en/latest/markdown/podman-network.1.html)

### `pod` - Group containers that share a network

![Containers in a pod share one network namespace and reach each other at localhost](/assets/illustrations/podman-pod.svg "Containers in a pod share the pod's network; publish ports on the pod.")
<!-- {: .-figure } -->

```bash
podman pod create --name webpod -p 8080:80
podman run -d --pod webpod --name app myapp:1.0
podman pod ps
podman pod stop webpod
```
<!-- {: data-highlight="podman pod"} -->

Ports belong to the pod, so publish once at `pod create`. Containers in a pod share `localhost` and the infra container's namespace.

See: [podman pod](https://docs.podman.io/en/latest/markdown/podman-pod.1.html)

## Rootless by default

### `--userns=keep-id` - Fix bind-mount permissions

```bash
podman run -it --userns=keep-id \
  -v "$PWD":/app -w /app \
  docker.io/library/node:24 npm test
```
<!-- {: data-highlight="--userns=keep-id"} -->

Rootless Podman shifts container UIDs into a subuid range, so bind-mounted files look owned by a stranger. `keep-id` maps your UID through, so files stay yours.

See: [podman run --userns](https://docs.podman.io/en/latest/markdown/podman-run.1.html#--userns-mode)

### Docker socket - Use Docker tools with Podman

```bash
systemctl --user enable --now podman.socket
export DOCKER_HOST=unix://$XDG_RUNTIME_DIR/podman/podman.sock
docker ps
```
<!-- {: data-highlight="podman.socket"} -->

The socket speaks the Docker API, so `docker`, Compose, and IDEs can drive rootless Podman. Quadlet and `podman compose` remain the native paths.

See: [podman system service](https://docs.podman.io/en/latest/markdown/podman-system-service.1.html)

### Docker CLI differences

| Podman                          | Docker                    |
| ------------------------------- | ------------------------- |
| No daemon; runs as your user    | Daemon (`dockerd`)        |
| `podman pull` needs full names  | Short image names         |
| `podman build --manifest`       | buildx                    |
| `podman compose`                | Docker Compose included   |
| Pods                            | —                         |
| Quadlet units                   | —                         |

Most `docker` flags carry over; `docker buildx` and short image names are the usual surprises.

See: [Docker CLI cheatsheet](./docker)

## Quadlet

### `.container` - Run a container as a systemd service

#### `~/.config/containers/systemd/web.container`

```ini
[Unit]
Description=Web app

[Container]
Image=docker.io/library/nginx:1.30-alpine
PublishPort=8080:80
Volume=/srv/web:/usr/share/nginx/html:ro

[Service]
Restart=always

[Install]
WantedBy=default.target
```
<!-- {: data-highlight="[Container]"} -->

#### Start it

```bash
systemctl --user daemon-reload
systemctl --user start web.service
systemctl --user status web.service
```
<!-- {: data-highlight="start web.service"} -->

Quadlet is a systemd generator: on reload it turns each unit file into a service that runs the container. `PublishPort`, `Volume`, and `UserNS=keep-id` replace the flags.

See: [container units](https://docs.podman.io/en/latest/markdown/podman-container.unit.5.html)

### `.pod`, `.volume` and `.network` units

| Unit        | Creates                  |
| ----------- | ------------------------ |
| `.pod`      | A pod containers join via `Pod=` |
| `.volume`   | A named volume           |
| `.network`  | A network                |
| `.image`    | A pulled image           |
| `.build`    | A built image            |
| `.kube`     | A pod from Kubernetes YAML |

Reference each one from a `.container` file, for example `Pod=web.pod` or `Volume=data.volume:/data`.

See: [Quadlet units](https://docs.podman.io/en/latest/markdown/podman-systemd.unit.5.html)

## Compose and Kubernetes

### `compose` - Run a Compose file

```bash
podman compose up -d
podman compose down
```
<!-- {: data-highlight="podman compose"} -->

`podman compose` delegates to a provider set in `containers.conf`. Install one; the Compose file stays unchanged.

See: [podman compose](https://docs.podman.io/en/latest/markdown/podman-compose.1.html)

### `generate kube` and `play kube` - Convert to Kubernetes YAML

#### Export a pod as YAML

```bash
podman generate kube webpod > webpod.yaml
```
<!-- {: data-highlight="generate kube"} -->

#### Run YAML as a pod

```bash
podman play kube webpod.yaml
```
<!-- {: data-highlight="podman play kube"} -->

YAML round-trips: export a running pod, then recreate it anywhere that plays Kubernetes YAML.

See: [podman generate kube](https://docs.podman.io/en/latest/markdown/podman-generate-kube.1.html) and [podman play kube](https://docs.podman.io/en/latest/markdown/podman-play-kube.1.html)

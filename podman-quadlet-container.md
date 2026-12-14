---
title: How to run a container with Quadlet
link_title: Podman Quadlet container
subtitle: Containers as systemd units
logo: { src: /assets/logos/podman.svg }
category: Containers
layout: snippet
parent: /podman
description: "Put a `[Container]` unit in `~/.config/containers/systemd/` and start it with `systemctl --user`."
last_verified_with: "Podman 6.2.1."
created_at: 2026-12-14
updated: 2026-12-14
links:
  - title: Quadlet basic usage
    url: https://docs.podman.io/en/latest/markdown/podman-quadlet-basic-usage.7.html
---

## Quadlet units
<!-- {: .-snippets} -->

### Write the unit file

<!-- {: .-snippet} -->

#### `~/.config/containers/systemd/web.container`

```ini
[Container]
Image=docker.io/library/nginx:1.30-alpine
PublishPort=8080:80

[Service]
Restart=always

[Install]
WantedBy=default.target
```
<!-- {: data-highlight="[Container]"} -->

**Describes the container declaratively.** Keys such as `Image`, `PublishPort`, and `Volume` mirror the `podman run` flags. See [container units](https://docs.podman.io/en/latest/markdown/podman-container.unit.5.html).

### Generate the service

<!-- {: .-snippet} -->

```bash
systemctl --user daemon-reload
systemctl --user start web.service
```
<!-- {: data-highlight="start web.service"} -->

**Generates a real systemd service.** Quadlet translates the file on reload, so `systemctl --user status web.service` manages the container like any other unit. See [Quadlet units](https://docs.podman.io/en/latest/markdown/podman-systemd.unit.5.html).

### Attach a volume unit

<!-- {: .-snippet} -->

#### `web.container`

```ini
[Container]
Image=docker.io/library/nginx:1.30-alpine
Volume=data.volume:/data
```
<!-- {: data-highlight="data.volume"} -->

#### `data.volume`

```ini
[Volume]
```

**References companion units by filename.** A `.volume` file with an empty `[Volume]` section creates the named volume Quadlet substitutes into the mount. See [volume units](https://docs.podman.io/en/latest/markdown/podman-volume.unit.5.html).

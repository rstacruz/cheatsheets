---
title: How to run Magnitude in Docker
link_title: Run Magnitude in Docker
subtitle: Serve models in a container
category: Apps
layout: snippet
parent: /magnitude
description: 'Run `docker run -d --name magnitude -p 10100:10100 -v magnitude:/data magnitudedev/magnitude` to serve Magnitude in Docker.'
logo: { set: icon-park-outline, name: box }
last_verified_with: "magnitudedev/magnitude, CLI 0.3.60."
created_at: 2026-12-09
updated: 2026-12-09
last_verified_at: 2027-01-03
links:
  - title: Docker installation
    url: https://docs.magnitude.dev/installation/docker
  - title: Network access
    url: https://docs.magnitude.dev/api/network-access
---

## Docker
<!-- {: .-snippets} -->

### Start the container
<!-- {: .-snippet} -->

```sh
docker run -d --name magnitude \
  --restart unless-stopped \
  -p 10100:10100 -v magnitude:/data \
  magnitudedev/magnitude
```
<!-- {: data-highlight="docker run"} -->

**Starts the server.** The named volume keeps models, settings, and the network key. See [Docker installation](https://docs.magnitude.dev/installation/docker).

### Read the network key
<!-- {: .-snippet} -->

```sh
docker exec magnitude cat \
  /data/.magnitude/config.json
```
<!-- {: data-highlight="/data/.magnitude/config.json"} -->

**Finds `network.apiKey`.** Callers outside the container send it as a Bearer token. See [Docker installation](https://docs.magnitude.dev/installation/docker#the-network-key).

### Download a model
<!-- {: .-snippet} -->

```sh
docker exec magnitude magnitude \
  models pull "MODEL_ID"
```
<!-- {: data-highlight="models pull"} -->

**Downloads one model.** Get the ID with `docker exec magnitude magnitude models recommend`. See [Docker installation](https://docs.magnitude.dev/installation/docker).

### Call the API from the host
<!-- {: .-snippet} -->

```sh
curl -H "Authorization: Bearer KEY" \
  http://127.0.0.1:10100/inference/v1/models
```
<!-- {: data-highlight="Authorization: Bearer KEY"} -->

**Requires the network key.** Requests through the published port count as external. See [Network access](https://docs.magnitude.dev/api/network-access).

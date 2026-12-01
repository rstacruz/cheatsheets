---
title: How to set the n8n encryption key
link_title: n8n encryption key
subtitle: Persist credential encryption
logo: { src: /assets/logos/n8n.svg }
category: Devops
layout: snippet
parent: /n8n
description: 'Set `export N8N_ENCRYPTION_KEY=$(openssl rand -hex 32)` before first start so n8n credentials survive a container replacement.'
last_verified_with: "n8n 3.4.1."
created_at: 2026-12-02
updated: 2026-12-02
links:
  - title: Deployment variables
    url: https://docs.n8n.io/deploy/host-n8n/configure-n8n/basic-configuration/use-environment-variables/deployment
  - title: Install with Docker
    url: https://docs.n8n.io/deploy/host-n8n/install-options/install-with-docker
  - title: n8n cheatsheet
    url: /n8n
---

## Encryption key
<!-- {: .-snippets} -->

### Generate a key
<!-- {: .-snippet} -->

```bash
export N8N_ENCRYPTION_KEY=\
  $(openssl rand -hex 32)
```
<!-- {: data-highlight="N8N_ENCRYPTION_KEY"} -->

**Seeds the key.** Export it so the next command can read it; n8n otherwise generates a random key on first launch. See [deployment variables](https://docs.n8n.io/deploy/host-n8n/configure-n8n/basic-configuration/use-environment-variables/deployment).

### Pass it to Docker
<!-- {: .-snippet} -->

```bash
docker run -e N8N_ENCRYPTION_KEY \
  -v n8n_data:/home/node/.n8n \
  n8nio/n8n:3.4.1
```
<!-- {: data-highlight="-e N8N_ENCRYPTION_KEY"} -->

**Shares the host value.** `-e` passes the exported key into the container; keep it the same on every instance. See [Install with Docker](https://docs.n8n.io/deploy/host-n8n/install-options/install-with-docker).

### Read from a file
<!-- {: .-snippet} -->

```bash
N8N_ENCRYPTION_KEY_FILE=\
  /run/secrets/n8n_key
```
<!-- {: data-highlight="N8N_ENCRYPTION_KEY_FILE"} -->

**Uses Docker secrets.** Appending `_FILE` reads the value from a mounted file. See [basic configuration](https://docs.n8n.io/deploy/host-n8n/configure-n8n/basic-configuration).

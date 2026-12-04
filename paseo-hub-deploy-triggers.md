---
title: How to deploy Paseo Hub triggers
link_title: Deploy Paseo Hub triggers
subtitle: Validate and install YAML rules
logo: { src: /assets/logos/paseo.svg, mono: true }
category: Agents
layout: snippet
parent: /paseo-hub
description: "Run `paseo hub deploy` to validate every trigger YAML file and install triggers by name while preserving webhook URLs."
last_verified_with: "Paseo Hub 0.12.0, Paseo CLI 0.19.1."
created_at: 2026-11-28
updated: 2026-12-05
last_verified_at: 2026-12-05
links:
  - title: Hub configuration
    url: https://paseo.sh/docs/hub/configuration
  - title: Trigger YAML reference
    url: https://paseo.sh/docs/hub/configuration/reference
---

## Deploying triggers
<!-- {: .-snippets} -->

### Install the triggers
<!-- {: .-snippet} -->

```sh
paseo hub deploy
```
<!-- {: data-highlight="paseo hub deploy"} -->

**Installs by YAML name.** Every file validates before the first install; redeploying preserves webhook URLs. See [Deploy from the CLI](https://paseo.sh/docs/hub/configuration).

### Validate before installing
<!-- {: .-snippet} -->

```sh
paseo hub deploy --dry-run
```
<!-- {: data-highlight="--dry-run"} -->

**Checks every trigger file.** Hub validates YAML and agent settings without writing revisions. See [Deploy from the CLI](https://paseo.sh/docs/hub/configuration).

### Generate a starter
<!-- {: .-snippet} -->

```sh
paseo hub init
```
<!-- {: data-highlight="paseo hub init"} -->

**Writes a validated starter.** Setup asks for an agent provider and model, your member ID, and whether to deploy. See [Generated starter trigger](https://paseo.sh/docs/hub/configuration).

### Use an explicit origin
<!-- {: .-snippet} -->

```sh
paseo hub deploy \
  --hub https://hub.example.com \
  --api-key "$ORG_API_KEY"
```
<!-- {: data-highlight="--hub"} -->

**Overrides the stored login.** `--hub` and `--api-key` take precedence over environment values. See [Deploy from the CLI](https://paseo.sh/docs/hub/configuration).

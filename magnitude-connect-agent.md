---
title: How to connect an agent to Magnitude
link_title: Connect an agent to Magnitude
subtitle: Use local models in Codex
category: Apps
layout: snippet
parent: /magnitude
description: 'Run `magnitude connections connect codex --set-model MODEL_ID` to point Codex at a local Magnitude model.'
logo: { set: icon-park-outline, name: link }
last_verified_with: "Magnitude CLI 0.3.60."
created_at: 2026-12-09
updated: 2026-12-09
last_verified_at: 2027-01-03
links:
  - title: Codex integration
    url: https://docs.magnitude.dev/integrations/codex
  - title: Integrations overview
    url: https://docs.magnitude.dev/integrations/overview
  - title: CLI reference
    url: https://docs.magnitude.dev/reference
---

## Connect
<!-- {: .-snippets} -->

### Connect Codex
<!-- {: .-snippet} -->

```sh
magnitude connections connect codex \
  --set-model MODEL_ID
```
<!-- {: data-highlight="magnitude connections connect"} -->

**Configures Codex locally.** Install the harness and download a model first. See [Codex integration](https://docs.magnitude.dev/integrations/codex).

### Check connections
<!-- {: .-snippet} -->

```sh
magnitude connections list
```
<!-- {: data-highlight="magnitude connections list"} -->

**Lists installation state.** Each supported harness shows whether it is connected. See [Integrations overview](https://docs.magnitude.dev/integrations/overview).

### Refresh a connection
<!-- {: .-snippet} -->

```sh
magnitude connections sync codex
```
<!-- {: data-highlight="connections sync"} -->

**Refreshes one integration.** Sync picks up model or skill changes after connecting. See [CLI reference](https://docs.magnitude.dev/reference).

### Run Codex
<!-- {: .-snippet} -->

```sh
codex -c model_provider=magnitude \
  --model magnitude-local/MODEL_ID
```
<!-- {: data-highlight="model_provider=magnitude"} -->

**Uses the local model.** Magnitude must keep serving while Codex sends requests. See [Codex integration](https://docs.magnitude.dev/integrations/codex).

### Check the API
<!-- {: .-snippet} -->

```sh
curl http://127.0.0.1:10100/inference/v1/models
```
<!-- {: data-highlight="/inference/v1/models"} -->

**Lists available models.** Use the exact `id` from this response with `--set-model`. See [API overview](https://docs.magnitude.dev/api/overview).

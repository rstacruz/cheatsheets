---
title: How to launch a cloud computer on Orgo
link_title: Orgo launch computer
subtitle: Create a Linux cloud computer
logo: { src: /assets/logos/orgo.svg, mono: true }
category: API
layout: snippet
parent: /orgo
description: 'Run `orgo init` to sign in and launch a Medium Linux computer, or `orgo computers create --name agent-1` for a sized computer.'
created_at: 2026-12-18
updated: 2026-12-18
last_verified_at: 2026-12-18
last_verified_with: "orgo 2.6.0, Orgo API 2.0.0."
links:
  - title: Quickstart
    url: https://docs.orgo.ai/quickstart
  - title: CLI guide
    url: https://docs.orgo.ai/guides/cli
---

## Launch a computer
<!-- {: .-snippets} -->

### Quick start
<!-- {: .-snippet} -->

```bash
orgo init
```
<!-- {: data-highlight="orgo init"} -->

**Signs in and launches.** Runs a Medium Linux computer (2 vCPU, 8 GB) by the hour from account credit or your paid plan. See [Quickstart](https://docs.orgo.ai/quickstart).

### Create with flags
<!-- {: .-snippet} -->

```bash
orgo computers create \
  --name agent-1 --ram 8 --cpu 2
```
<!-- {: data-highlight="orgo computers create"} -->

**Sizes and names a computer.** Prompts for workspace, name, RAM, and CPU unless you pass them as flags; `-y` takes defaults. See [CLI guide](https://docs.orgo.ai/guides/cli).

### Create over HTTP
<!-- {: .-snippet} -->

```bash
WS=your-workspace-id
curl -X POST \
  https://www.orgo.ai/api/computers \
  -H "Authorization: Bearer $ORGO_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"workspace_id": "'"$WS"'",
       "name": "agent-1"}'
```
<!-- {: data-highlight="/api/computers"} -->

**Usually returns `status: running`.** Poll `GET /computers/{id}` if it says `creating`. Other body fields: `ram`, `cpu`, `os`, `region`, `template_ref`. See [Create computer](https://docs.orgo.ai/api-reference/computers/create).

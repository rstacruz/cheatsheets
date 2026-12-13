---
title: How to point any client at Weave Router
link_title: Weave Router endpoint setup
subtitle: Endpoint-only client integration
logo: { src: /assets/logos/weave-router.svg }
category: Agents
layout: snippet
parent: /weave-router
description: 'Point any OpenAI-compatible client at `https://router.weaveos.com/v1` with model `weave-auto` and an `rk_` key; no SDK change needed.'
last_verified_with: "Weave Router 0.2.44, @weave-os/router 0.2.44."
created_at: 2026-12-13
updated: 2026-12-13
links:
  - title: Endpoint reference
    url: https://github.com/weave-os/router/blob/main/docs/ENDPOINTS.md
  - title: Weave Router cheatsheet
    url: ./weave-router
---

## Weave Router endpoint
<!-- {: .-snippets} -->

### Call chat completions with curl
<!-- {: .-snippet} -->

```bash
BASE=https://router.weaveos.com/v1
curl $BASE/chat/completions \
  -H "Authorization: Bearer rk_..." \
  -H 'Content-Type: application/json' \
  -d '{"model":"weave-auto","messages":['\
'{"role":"user","content":"Hi"}]}'
```
<!-- {: data-highlight="$BASE/chat/completions"} -->

**Swaps endpoint, key, and model.** Anthropic-format clients post the same body shape to `/v1/messages` instead; the router translates between formats. See the [endpoint reference](https://github.com/weave-os/router/blob/main/docs/ENDPOINTS.md).

### Use an OpenAI SDK client
<!-- {: .-snippet} -->

```python
from openai import OpenAI

client = OpenAI(
    base_url="https://router.weaveos.com/v1",
    api_key="rk_...",
)

client.chat.completions.create(
    model="weave-auto",
    messages=[{"role": "user", "content": "Hi"}],
)
```
<!-- {: data-highlight="base_url="} -->

**Needs no new SDK.** Any OpenAI-compatible client works unchanged — streaming, tool calls, and vision pass through the router's translation. See the [API overview](https://github.com/weave-os/router#api).

### Read the served model
<!-- {: .-snippet} -->

```bash
BASE=https://router.weaveos.com/v1
curl -si $BASE/chat/completions \
  -H "Authorization: Bearer rk_..." \
  -d '{"model":"weave-auto","messages":['\
'{"role":"user","content":"Hi"}]}'
```
<!-- {: data-highlight="curl -si"} -->

**Reads `x-router-model` for the truth.** A `/v1/route` preview can differ from the served model, since serving re-runs routing; non-streaming responses also carry `x-router-cost-usd`. See the [endpoint reference](https://github.com/weave-os/router/blob/main/docs/ENDPOINTS.md).

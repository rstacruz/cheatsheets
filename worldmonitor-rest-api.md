---
title: How to call the World Monitor REST API
link_title: Call the World Monitor API
subtitle: Call the API with curl
description: 'Send `X-WorldMonitor-Key: wm_…` to `https://api.worldmonitor.app/api/<service>/v1/<rpc-name>`, or use `worldmonitor get` and `worldmonitor list`.'
logo: { set: icon-park-outline, name: dashboard }
category: Apps
layout: snippet
parent: /worldmonitor
last_verified_with: "worldmonitor 0.2.2, World Monitor 2.11.11."
created_at: 2026-12-14
updated: 2026-12-14
last_verified_at: 2026-12-14
links:
  - title: API reference
    url: https://www.worldmonitor.app/docs/api-reference
---

## Calling the API
<!-- {: .-snippets} -->

### Call one endpoint with curl
<!-- {: .-snippet} -->

```bash
API=https://api.worldmonitor.app/api
curl -s "$API/market/v1/get-fear-greed-index" \
  -H "X-WorldMonitor-Key: wm_xxxxxxxx"
```
<!-- {: data-highlight="X-WorldMonitor-Key"} -->

**Header carries the key.** Every service follows `/api/<service>/v1/<rpc-name>`; `$API` holds the base, and a space after the header colon is fine here. See [API reference](https://www.worldmonitor.app/docs/api-reference).

### Discover operations from the CLI
<!-- {: .-snippet} -->

```bash
worldmonitor list cyber
```
<!-- {: data-highlight="worldmonitor list cyber"} -->

#### Output

```text
1 operation(s):
GET   /api/cyber/v1/list-cyber-threats
```

**Spec public, calls authenticated.** `list` needs no key, while `get <path>` and `health` do. See [API reference](https://www.worldmonitor.app/docs/api-reference).

### Batch several reads
<!-- {: .-snippet} -->

```bash
API=https://api.worldmonitor.app/api
curl -s -X POST "$API/batch/v1/execute" \
  -H "X-WorldMonitor-Key: wm_xxxxxxxx" \
  -H 'Content-Type: application/json' \
  -d '{"operations":[
  {"id":"fear-greed",
  "path":"/api/market/v1/get-fear-greed-index"}
  ]}'
```
<!-- {: data-highlight="batch/v1/execute"} -->

**Twenty GETs, one round trip.** Query strings pass through untouched, but each operation still counts against quota. See [API reference](https://www.worldmonitor.app/docs/api-reference).

---
title: How to tail Worker logs with the Cloudflare CLI
link_title: Tail Worker logs with cf
subtitle: Stream live observability events
category: Devops
layout: snippet
parent: /cloudflare-cli
description: 'Run `cf observability tail --worker my-worker` to stream live Workers Logs events; enable Workers Logs for the Worker first.'
logo: { set: icon-park-outline, name: message }
last_verified_with: "Cloudflare CLI (cf) 1.0.0."
created_at: 2026-12-10
updated: 2026-12-10
links:
  - title: Wrangler to cf reference
    url: https://developers.cloudflare.com/cf/wrangler/reference/
  - title: Workers Logs
    url: https://developers.cloudflare.com/workers/observability/logs/workers-logs/
---

## Live tail
<!-- {: .-snippets} -->

### Tail one Worker
<!-- {: .-snippet} -->

```sh
cf observability tail --worker my-worker
```
<!-- {: data-highlight="cf observability tail"} -->

**Streams Worker events.** Workers Logs must be enabled for the Worker. See [Wrangler to cf reference](https://developers.cloudflare.com/cf/wrangler/reference/).

### Tail all events
<!-- {: .-snippet} -->

```sh
cf observability tail --all
```
<!-- {: data-highlight="--all"} -->

**Streams account events.** Use this when no single Worker is the target. See [Wrangler to cf reference](https://developers.cloudflare.com/cf/wrangler/reference/).

### Preview the tail
<!-- {: .-snippet} -->

```sh
cf observability tail --worker my-worker \
  --dry-run
```
<!-- {: data-highlight="--dry-run"} -->

**Checks the request.** The dry run shows the live-tail call without opening it. See [Workers Logs](https://developers.cloudflare.com/workers/observability/logs/workers-logs/).

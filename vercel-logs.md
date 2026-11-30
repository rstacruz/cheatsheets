---
title: How to query Vercel logs
link_title: Filter Vercel logs
subtitle: Runtime and request records
category: Devops
layout: snippet
parent: /vercel
description: "Run `vercel logs --since 1h` to query the last hour of runtime logs from the linked project."
last_verified_with: "Vercel CLI 68.0.0."
created_at: 2026-11-30
updated: 2026-11-30
links:
  - title: vercel logs
    url: https://vercel.com/docs/cli/logs
  - title: Runtime logs
    url: https://vercel.com/docs/logs/runtime
---

## Log queries
<!-- {: .-snippets} -->

### Recent runtime logs
<!-- {: .-snippet} -->

```sh
vercel logs --since 1h
```
<!-- {: data-highlight="--since"} -->

**Queries the last hour.** Defaults are the linked project, 30 minutes, and 100 records. See [vercel logs](https://vercel.com/docs/cli/logs).

### Find errors
<!-- {: .-snippet} -->

```sh
vercel logs runtime \
  --query 'level:error' \
  --since 1h
```
<!-- {: data-highlight="--query"} -->

**Filters by level.** `--query` uses a KQL subset; bare words search messages. See [vercel logs](https://vercel.com/docs/cli/logs#query).

### Show server errors
<!-- {: .-snippet} -->

```sh
vercel logs requests \
  --query 'httpStatus >= 500'
```
<!-- {: data-highlight="vercel logs requests"} -->

**Reads CDN records.** Request logs hold status, route, and cache fields. See [vercel logs](https://vercel.com/docs/cli/logs).

### Read as JSON
<!-- {: .-snippet} -->

```sh
vercel logs --json | \
  jq 'select(.type == "log") | .data'
```
<!-- {: data-highlight="--json"} -->

**Emits JSON Lines.** Each log has `type` and `data`; the last line is a summary. See [vercel logs](https://vercel.com/docs/cli/logs#json).

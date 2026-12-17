---
title: How to create and use an Orgo API key
link_title: Orgo API key
subtitle: Keys for the Orgo API
logo: { src: /assets/logos/orgo.svg, mono: true }
category: API
layout: snippet
parent: /orgo
description: 'Create a key with `orgo api-keys create --name ci` or the dashboard, then send it as `Authorization: Bearer $ORGO_API_KEY`.'
created_at: 2026-12-18
updated: 2026-12-18
last_verified_at: 2026-12-18
last_verified_with: "orgo 2.6.0, Orgo API 2.0.0."
links:
  - title: Authentication
    url: https://docs.orgo.ai/api-reference/authentication
  - title: CLI guide
    url: https://docs.orgo.ai/guides/cli
---

## Authenticate requests
<!-- {: .-snippets} -->

### Create a key
<!-- {: .-snippet} -->

```bash
orgo api-keys create --name ci \
  --workspace project-x
```
<!-- {: data-highlight="orgo api-keys create"} -->

**Prints the key once.** `--workspace` scopes it to one workspace; omit it for an account-wide key that reaches every workspace. See [API keys](https://docs.orgo.ai/api-reference/authentication).

### Use the key
<!-- {: .-snippet} -->

```bash
curl https://www.orgo.ai/api/workspaces \
  -H "Authorization: Bearer $ORGO_API_KEY"
```
<!-- {: data-highlight="ORGO_API_KEY"} -->

**Requests use a Bearer token.** The CLI reads `ORGO_API_KEY` before `~/.orgo/credentials.json`, so scripts never need `orgo login`. See [Authentication](https://docs.orgo.ai/api-reference/authentication).

### Create over HTTP
<!-- {: .-snippet} -->

```bash
WS=your-workspace-id
curl -X POST https://www.orgo.ai/api/keys \
  -H "Authorization: Bearer $ORGO_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name": "ci",
       "workspace_id": "'"$WS"'"}'
```
<!-- {: data-highlight="/api/keys"} -->

**Mints a workspace-scoped key.** Add `workspace_id` to the body to scope it, or omit it for account-wide; the response carries the plaintext as `key`. See [Authentication](https://docs.orgo.ai/api-reference/authentication).

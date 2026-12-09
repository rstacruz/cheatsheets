---
title: How to set a Worker secret with the Cloudflare CLI
link_title: Set a Worker secret with cf
subtitle: Manage Worker secrets
category: Devops
layout: snippet
parent: /cloudflare-cli
description: 'Run `cf workers secrets update API_KEY --worker my-worker` to add a secret and deploy a new Worker Version with the Cloudflare CLI.'
logo: { set: icon-park-outline, name: key }
last_verified_with: "Cloudflare CLI (cf) 1.0.0."
created_at: 2026-12-10
updated: 2026-12-10
links:
  - title: Wrangler to cf reference
    url: https://developers.cloudflare.com/cf/wrangler/reference/
  - title: Develop, build, and deploy
    url: https://developers.cloudflare.com/cf/projects/
---

## Worker secrets
<!-- {: .-snippets} -->

### Set a secret
<!-- {: .-snippet} -->

```sh
cf workers secrets update API_KEY \
  --worker my-worker
```
<!-- {: data-highlight="cf workers secrets update"} -->

**Creates a new version.** In a terminal, `cf` prompts for the value and masks it. See [Secrets](https://developers.cloudflare.com/cf/wrangler/reference/#secrets).

### Pass a value in CI
<!-- {: .-snippet} -->

```sh
echo "$SECRET_VALUE" \
  | cf workers secrets update API_KEY \
    --worker my-worker --type secret_text
```
<!-- {: data-highlight="--type secret_text"} -->

**Reads from stdin.** Non-interactive runs need the secret type explicitly. See [Secrets](https://developers.cloudflare.com/cf/wrangler/reference/#secrets).

### Upload with a deploy
<!-- {: .-snippet} -->

```sh
cf deploy --secrets-file .env.production
```
<!-- {: data-highlight="--secrets-file"} -->

**Sends several secrets.** The file can use `.env` or JSON format. See [Deploy](https://developers.cloudflare.com/cf/projects/#deploy).

### List secrets
<!-- {: .-snippet} -->

```sh
cf workers secrets list --worker my-worker
```
<!-- {: data-highlight="cf workers secrets list"} -->

**Shows saved bindings.** The group also has `get`, `delete`, and `bulk-edit`. See [Secrets](https://developers.cloudflare.com/cf/wrangler/reference/#secrets).

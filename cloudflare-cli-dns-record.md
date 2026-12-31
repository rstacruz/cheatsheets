---
title: How to create a DNS record with the Cloudflare CLI
link_title: Create a DNS record
subtitle: Manage DNS from the terminal
category: Devops
layout: snippet
parent: /cloudflare-cli
description: 'Use `cf dns records create -z example.com` with a JSON body and preview the request before sending it.'
logo: { set: icon-park-outline, name: setting }
last_verified_with: "Cloudflare CLI (cf) 1.0.0."
created_at: 2026-12-10
updated: 2026-12-10
links:
  - title: Manage resources
    url: https://developers.cloudflare.com/cf/get-started/resources/
  - title: Cloudflare CLI documentation
    url: https://developers.cloudflare.com/cf/
---

## DNS records
<!-- {: .-snippets} -->

### Build the body
<!-- {: .-snippet} -->

```bash
BODY='{"type":"A","name":"test",'
BODY+='"content":"192.0.2.1"}'
```
<!-- {: data-highlight="BODY"} -->

**Builds the JSON body.** Generated create commands take `--body` as raw JSON. See [Create the record](https://developers.cloudflare.com/cf/get-started/resources/#4-create-the-record).

### Preview the request
<!-- {: .-snippet} -->

```sh
cf dns records create -z ZONE_ID \
  --body "$BODY" --dry-run
```
<!-- {: data-highlight="--dry-run"} -->

**Previews the API call.** Dry runs need no credentials; use a zone ID because domain names are not resolved. See [Preview a change](https://developers.cloudflare.com/cf/get-started/resources/#3-preview-a-change).

### Create the record
<!-- {: .-snippet} -->

```sh
cf dns records create -z example.com \
  --body "$BODY"
```
<!-- {: data-highlight="cf dns records create"} -->

**Creates the record.** The result is JSON, including the new record ID. See [Create the record](https://developers.cloudflare.com/cf/get-started/resources/#4-create-the-record).

### Find the record ID
<!-- {: .-snippet} -->

```sh
cf dns records list -z example.com \
  --name test.example.com
```
<!-- {: data-highlight="--name"} -->

**Filters records by name.** Pipe to `jq -r '.[0].id'` to get the ID. See [Filter the output](https://developers.cloudflare.com/cf/get-started/resources/#5-filter-the-output).

### Delete the record
<!-- {: .-snippet} -->

```sh
cf dns records delete RECORD_ID \
  -z example.com --force
```
<!-- {: data-highlight="--force"} -->

**Deletes without prompting.** Check `--help` first: `--force` can do more. See [Delete the record](https://developers.cloudflare.com/cf/get-started/resources/#6-delete-the-record).

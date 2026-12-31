---
title: How to find a Cloudflare CLI command
link_title: Find a Cloudflare CLI command
subtitle: Discover commands locally
category: Devops
layout: snippet
parent: /cloudflare-cli
description: 'Run `cf cli search "create a DNS record"` to find generated API commands locally, then inspect their inputs with `cf schema`.'
logo: { set: icon-park-outline, name: search }
last_verified_with: "Cloudflare CLI (cf) 1.0.0."
created_at: 2026-12-10
updated: 2026-12-10
links:
  - title: Get started
    url: https://developers.cloudflare.com/cf/get-started/
  - title: Use cf with coding agents
    url: https://developers.cloudflare.com/cf/agents/
---

## Find commands
<!-- {: .-snippets} -->

### Search by task
<!-- {: .-snippet} -->

```sh
cf cli search "create a DNS record"
```
<!-- {: data-highlight="cf cli search"} -->

**Finds matching commands.** Search runs locally, needs no login, and prints up to five matches. See [Find commands](https://developers.cloudflare.com/cf/get-started/#find-commands).

### Inspect the inputs
<!-- {: .-snippet} -->

```sh
cf schema dns records create
```
<!-- {: data-highlight="cf schema"} -->

**Shows the API request.** Generated commands list their path, parameters, and body fields. See [Use cf with coding agents](https://developers.cloudflare.com/cf/agents/#help-your-agent-find-commands).

### Preview a call
<!-- {: .-snippet} -->

```sh
cf d1 create --name my-db --dry-run
```
<!-- {: data-highlight="--dry-run"} -->

**Previews without sending.** Dry runs need no credentials and print the request as JSON. See [Preview a change](https://developers.cloudflare.com/cf/get-started/resources/#3-preview-a-change).

### Browse one product
<!-- {: .-snippet} -->

```sh
cf dns --help
```
<!-- {: data-highlight="cf dns --help"} -->

**Lists a product's commands.** Use group help after a search narrows the product. See [Get started](https://developers.cloudflare.com/cf/get-started/#find-commands).

### Search the docs
<!-- {: .-snippet} -->

```sh
cf docs search "proxy a DNS record"
```
<!-- {: data-highlight="cf docs search"} -->

**Finds upstream guides.** Results are ranked JSON; no Cloudflare login is needed. See [Find Cloudflare documentation](https://developers.cloudflare.com/cf/agents/#find-cloudflare-documentation).

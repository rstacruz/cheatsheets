---
title: How to point a domain at a Vercel deployment
link_title: Alias a Vercel deployment
subtitle: Point a hostname
category: Devops
layout: snippet
parent: /vercel
description: "Run `vercel alias set my-app-a1b2c3.vercel.app preview.example.com` to point a hostname at that deployment."
last_verified_with: "Vercel CLI 68.0.0."
created_at: 2026-11-30
updated: 2026-11-30
links:
  - title: vercel alias
    url: https://vercel.com/docs/cli/alias
  - title: vercel promote
    url: https://vercel.com/docs/cli/promote
---

## Deployment aliases
<!-- {: .-snippets} -->

### Point a domain at a deployment
<!-- {: .-snippet} -->

```sh
vercel alias set \
  my-app-a1b2c3.vercel.app \
  preview.example.com
```
<!-- {: data-highlight="vercel alias set"} -->

**Points a hostname at it.** Omit the protocol prefix; `vercel alias` can add an existing domain and assign it in one step. See [vercel alias](https://vercel.com/docs/cli/alias).

### List aliases
<!-- {: .-snippet} -->

```sh
vercel alias list --limit 100
```
<!-- {: data-highlight="vercel alias list"} -->

**Shows assignments.** The default limit is 20; use `--next` to page through more. See [vercel alias](https://vercel.com/docs/cli/alias).

### Remove an alias
<!-- {: .-snippet} -->

```sh
vercel alias remove \
  preview.example.com \
  --confirm-name preview.example.com
```
<!-- {: data-highlight="vercel alias remove"} -->

**Detaches the hostname.** `--confirm-name` repeats the hostname to approve removal; `--yes` is deprecated. See [vercel alias](https://vercel.com/docs/cli/alias).

### Promote production instead
<!-- {: .-snippet} -->

```sh
vercel promote dpl_abc123
```
<!-- {: data-highlight="vercel promote"} -->

**Moves production domains.** For production traffic, `promote` is preferred over `alias`. See [vercel promote](https://vercel.com/docs/cli/promote).

---
title: How to point a domain at a Vercel deployment
link_title: Alias a Vercel deployment
subtitle: Point a hostname
category: Devops
layout: snippet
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

**Targets one deployment.** Omit the protocol prefix; the hostname must belong to your team. See [vercel alias](https://vercel.com/docs/cli/alias).

### List aliases
<!-- {: .-snippet} -->

```sh
vercel alias list --limit 100
```
<!-- {: data-highlight="--limit"} -->

**Shows assignments.** The default limit is 20; use `--next` to page through more. See [vercel alias](https://vercel.com/docs/cli/alias).

### Remove an alias
<!-- {: .-snippet} -->

```sh
vercel alias remove \
  preview.example.com --yes
```
<!-- {: data-highlight="vercel alias remove"} -->

**Detaches the hostname.** `--yes` skips the confirmation prompt. See [vercel alias](https://vercel.com/docs/cli/alias).

### Promote production instead
<!-- {: .-snippet} -->

```sh
vercel promote dpl_abc123
```
<!-- {: data-highlight="vercel promote"} -->

**Moves production domains.** For production traffic, `promote` is preferred over `alias`. See [vercel promote](https://vercel.com/docs/cli/promote).

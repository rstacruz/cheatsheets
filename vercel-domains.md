---
title: How to add a domain to a Vercel project
link_title: Add a Vercel domain
subtitle: Attach a hostname
category: Devops
layout: snippet
last_verified_with: "Vercel CLI 68.0.0."
created_at: 2026-11-30
updated: 2026-11-30
links:
  - title: vercel domains
    url: https://vercel.com/docs/cli/domains
  - title: Working with domains
    url: https://vercel.com/docs/domains/working-with-domains/add-a-domain
---

## Project domains
<!-- {: .-snippets} -->

### Add an owned domain
<!-- {: .-snippet} -->

```sh
vercel domains add \
  example.com my-app
```
<!-- {: data-highlight="vercel domains add"} -->

**Assigns a domain.** Add a domain you control; one used by another account needs TXT verification. See [vercel domains](https://vercel.com/docs/cli/domains).

### Check DNS
<!-- {: .-snippet} -->

```sh
vercel domains verify example.com
```
<!-- {: data-highlight="vercel domains verify"} -->

**Validates DNS.** The command reports misconfiguration and what to fix. See [vercel domains](https://vercel.com/docs/cli/domains).

### Search for names
<!-- {: .-snippet} -->

```sh
vercel domains search acme \
  --available
```
<!-- {: data-highlight="vercel domains search"} -->

**Finds registrable names.** `--available` keeps only unregistered candidates. See [vercel domains](https://vercel.com/docs/cli/domains).

### List domains
<!-- {: .-snippet} -->

```sh
vercel domains list --limit 100
```
<!-- {: data-highlight="vercel domains list"} -->

**Lists the scope.** Use `--scope` to inspect another team. See [vercel domains](https://vercel.com/docs/cli/domains).

---
title: How to migrate a Wrangler project to the Cloudflare CLI
link_title: Migrate Wrangler to cf
subtitle: Move Workers projects to cf
category: Devops
layout: snippet
parent: /cloudflare-cli
description: 'Run `cf migrate --dry-run` to preview the changes, then `cf migrate` to convert a Wrangler project to `cloudflare.config.ts`.'
logo: { set: icon-park-outline, name: code }
last_verified_with: "Cloudflare CLI (cf) 1.0.0."
created_at: 2026-12-10
updated: 2026-12-10
links:
  - title: Migrate a Wrangler project
    url: https://developers.cloudflare.com/cf/wrangler/migrate/
  - title: Wrangler to cf reference
    url: https://developers.cloudflare.com/cf/wrangler/reference/
---

## Migrate
<!-- {: .-snippets} -->

### Preview the changes
<!-- {: .-snippet} -->

```sh
cf migrate --dry-run
```
<!-- {: data-highlight="cf migrate --dry-run"} -->

**Shows planned edits.** The dry run writes no files; the real migration stops on a dirty worktree unless you pass `--force`. See [Migrate a Wrangler project](https://developers.cloudflare.com/cf/wrangler/migrate/).

### Convert the project
<!-- {: .-snippet} -->

```sh
cf migrate
```
<!-- {: data-highlight="cf migrate"} -->

**Writes typed config.** Worker name, bindings, routes, and IDs are preserved. See [Migrate a Wrangler project](https://developers.cloudflare.com/cf/wrangler/migrate/).

### Finish follow-ups
<!-- {: .-snippet} -->

```sh
cf build
```
<!-- {: data-highlight="cf build"} -->

**Validates the config.** Resolve every `TODO(@cloudflare)` before the build succeeds. See [Resolve follow-up items](https://developers.cloudflare.com/cf/wrangler/migrate/#resolve-follow-up-items).

### Replace environments
<!-- {: .-snippet} -->

```sh
cf deploy --mode staging
```
<!-- {: data-highlight="--mode staging"} -->

**Uses modes, not envs.** `--env NAME` becomes `--mode NAME` on project commands. See [Convert environments to modes](https://developers.cloudflare.com/cf/wrangler/reference/#environments-to-modes).

### Generate types
<!-- {: .-snippet} -->

```sh
cf workers types
```
<!-- {: data-highlight="cf workers types"} -->

**Writes binding types.** Run it after migration when the project builds with Wrangler. See [Generate types](https://developers.cloudflare.com/cf/projects/#generate-types).

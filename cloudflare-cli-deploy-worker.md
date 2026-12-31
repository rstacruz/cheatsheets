---
title: How to deploy a Worker with the Cloudflare CLI
link_title: Deploy a Worker with cf
subtitle: From scaffold to production
category: Devops
layout: snippet
parent: /cloudflare-cli
description: 'Run `cf init my-worker`, then `cf dev` and `cf deploy` to scaffold, preview, and publish a Worker with the Cloudflare CLI.'
logo: { set: icon-park-outline, name: upload }
last_verified_with: "Cloudflare CLI (cf) 1.0.0."
created_at: 2026-12-10
updated: 2026-12-10
links:
  - title: Deploy your first Worker
    url: https://developers.cloudflare.com/cf/get-started/first-worker/
  - title: Develop, build, and deploy
    url: https://developers.cloudflare.com/cf/projects/
---

## Deploy a Worker
<!-- {: .-snippets} -->

### Create the project
<!-- {: .-snippet} -->

```sh
cf init my-worker
cd my-worker
```
<!-- {: data-highlight="cf init"} -->

**Scaffolds a Worker.** The new project includes `cloudflare.config.ts` and Vite. See [Create a project](https://developers.cloudflare.com/cf/get-started/first-worker/#1-create-a-project).

### Run it locally
<!-- {: .-snippet} -->

```sh
cf dev
```
<!-- {: data-highlight="cf dev"} -->

**Starts the dev server.** It prints a local URL; sign-in is not needed yet. See [Develop locally](https://developers.cloudflare.com/cf/get-started/first-worker/#2-develop-locally).

### Check the build
<!-- {: .-snippet} -->

```sh
cf deploy --dry-run
```
<!-- {: data-highlight="cf deploy --dry-run"} -->

**Builds without uploading.** A dry run sends no API requests and needs no login. See [Deploy](https://developers.cloudflare.com/cf/projects/#deploy).

### Deploy
<!-- {: .-snippet} -->

```sh
cf deploy
```
<!-- {: data-highlight="cf deploy"} -->

**Publishes a new version.** Sign in first, or set `CLOUDFLARE_API_TOKEN`. See [Deploy](https://developers.cloudflare.com/cf/get-started/first-worker/#3-deploy).

### Reuse a build
<!-- {: .-snippet} -->

```sh
cf build
cf deploy --prebuilt
```
<!-- {: data-highlight="--prebuilt"} -->

**Deploys the exact build.** `--prebuilt` skips building and automatic setup. See [Deploy a prebuilt build](https://developers.cloudflare.com/cf/projects/#deploy-a-prebuilt-build).

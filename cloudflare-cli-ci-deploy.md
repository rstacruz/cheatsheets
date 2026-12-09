---
title: How to deploy a Worker from CI with the Cloudflare CLI
link_title: Deploy a Worker from CI with cf
subtitle: Build once, deploy that output
category: Devops
layout: snippet
parent: /cloudflare-cli
description: 'Run `cf build` once, then `cf deploy --prebuilt --dry-run` and `cf deploy --prebuilt` with `CLOUDFLARE_API_TOKEN` to deploy the same output.'
logo: { set: icon-park-outline, name: upload }
last_verified_with: "Cloudflare CLI (cf) 1.0.0."
created_at: 2026-12-10
updated: 2026-12-10
links:
  - title: Use cf in CI
    url: https://developers.cloudflare.com/cf/ci/
  - title: Develop, build, and deploy
    url: https://developers.cloudflare.com/cf/projects/
---

## CI deploy
<!-- {: .-snippets} -->

### Pin the CLI version
<!-- {: .-snippet} -->

```sh
npm i -D cf
```
<!-- {: data-highlight="npm i -D cf"} -->

**Uses one version everywhere.** `npx cf` then runs the project's copy. See [Pin the cf version](https://developers.cloudflare.com/cf/ci/#pin-the-cf-version).

### Provide credentials
<!-- {: .-snippet} -->

```sh
export CLOUDFLARE_API_TOKEN=TOKEN
export CLOUDFLARE_ACCOUNT_ID=ACCOUNT_ID
```
<!-- {: data-highlight="CLOUDFLARE_API_TOKEN"} -->

**Skips browser login.** A token takes priority over stored profiles. See [Provide credentials](https://developers.cloudflare.com/cf/ci/#provide-credentials).

### Build once
<!-- {: .-snippet} -->

```sh
npx cf build
```
<!-- {: data-highlight="npx cf build"} -->

**Writes Build Output.** The `.cloudflare/output/v1/` directory is the artifact. See [Build once, then deploy the build](https://developers.cloudflare.com/cf/ci/#build-once-then-deploy-the-build).

### Check without secrets
<!-- {: .-snippet} -->

```sh
npx cf deploy --prebuilt --dry-run
```
<!-- {: data-highlight="--dry-run"} -->

**Validates pull requests.** No API requests are sent and no login is needed. See [Check pull requests with a dry run](https://developers.cloudflare.com/cf/ci/#check-pull-requests-with-a-dry-run).

### Deploy the build
<!-- {: .-snippet} -->

```sh
npx cf deploy --prebuilt
```
<!-- {: data-highlight="--prebuilt"} -->

**Uploads that artifact.** The mode recorded in Build Output is reused. See [Build once, then deploy the build](https://developers.cloudflare.com/cf/ci/#build-once-then-deploy-the-build).

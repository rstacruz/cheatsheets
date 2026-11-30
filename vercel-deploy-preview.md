---
title: How to create a Vercel preview deployment
link_title: Vercel preview deploy
subtitle: CLI preview builds
category: Devops
layout: snippet
parent: /vercel
description: "Run `vercel` to build and deploy the project to the Preview Environment after the first deploy."
last_verified_with: "Vercel CLI 68.0.0."
created_at: 2026-11-30
updated: 2026-11-30
links:
  - title: vercel deploy
    url: https://vercel.com/docs/cli/deploy
  - title: Deploying from CLI
    url: https://vercel.com/docs/cli/deploying-from-cli
---

## Preview deployments
<!-- {: .-snippets} -->

### Deploy a preview
<!-- {: .-snippet} -->

```sh
vercel
```
<!-- {: data-highlight="vercel"} -->

**Deploys the project.** After the first deploy, bare `vercel` builds and deploys to the Preview Environment. See [vercel deploy](https://vercel.com/docs/cli/deploy).

### Target a project
<!-- {: .-snippet} -->

```sh
vercel deploy \
  --project my-app
```
<!-- {: data-highlight="--project"} -->

**Targets a project.** `--project` chooses a project without linking this directory. See [global options](https://vercel.com/docs/cli/global-options#project).

### Capture the URL
<!-- {: .-snippet} -->

```sh
vercel > deployment-url.txt
```
<!-- {: data-highlight=">"} -->

**Saves the URL.** Stdout is the deployment URL unless `--json` or non-interactive mode is set. See [vercel deploy](https://vercel.com/docs/cli/deploy#standard-output-usage).

### Force a rebuild
<!-- {: .-snippet} -->

```sh
vercel deploy --force
```
<!-- {: data-highlight="--force"} -->

**Ignores the cache.** `--force` creates a new deployment even when nothing changed. See [vercel deploy](https://vercel.com/docs/cli/deploy#force).

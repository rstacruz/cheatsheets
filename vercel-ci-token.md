---
title: How to deploy to Vercel from CI
link_title: Deploy to Vercel from CI
subtitle: Token-based deploys
category: Devops
layout: snippet
parent: /vercel
description: "Set `export VERCEL_TOKEN=vcp_xxx` so CI authenticates without exposing the token in process lists."
last_verified_with: "Vercel CLI 68.0.0."
created_at: 2026-11-30
updated: 2026-11-30
links:
  - title: Deploying from CLI
    url: https://vercel.com/docs/cli/deploying-from-cli
  - title: Global options
    url: https://vercel.com/docs/cli/global-options
---

## CI deployments
<!-- {: .-snippets} -->

### Authenticate with a token
<!-- {: .-snippet} -->

```sh
export VERCEL_TOKEN=vcp_xxx
```
<!-- {: data-highlight="VERCEL_TOKEN"} -->

**Uses a token.** CI reads `VERCEL_TOKEN`; `--token` also works but shows in process lists. See [global options](https://vercel.com/docs/cli/global-options#token).

### Identify the project
<!-- {: .-snippet} -->

```sh
export VERCEL_ORG_ID=team_xxx
export VERCEL_PROJECT_ID=prj_xxx
```
<!-- {: data-highlight="VERCEL_ORG_ID; VERCEL_PROJECT_ID"} -->

**Skips linking.** Copy both IDs from `.vercel/project.json` into CI secrets. See [global options](https://vercel.com/docs/cli/global-options#project).

### Deploy a preview
<!-- {: .-snippet} -->

```sh
vercel pull --yes \
  --environment=preview
vercel build
vercel deploy --prebuilt
```
<!-- {: data-highlight="--prebuilt"} -->

**Builds then uploads output.** `--prebuilt` deploys `.vercel/output` from your pipeline. See [deploying from CLI](https://vercel.com/docs/cli/deploying-from-cli#deploying-from-a-ci/cd-pipeline).

### Deploy production
<!-- {: .-snippet} -->

```sh
vercel pull --yes \
  --environment=production
vercel build --prod
vercel deploy --prebuilt --prod
```
<!-- {: data-highlight="--prod"} -->

**Targets production.** Add `--skip-domain` to stage first, then `vercel promote` when checks pass. See [deploying from CLI](https://vercel.com/docs/cli/deploying-from-cli#deploying-from-a-ci/cd-pipeline).

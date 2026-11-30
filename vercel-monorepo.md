---
title: How to deploy one app from a Vercel monorepo
link_title: Deploy a monorepo app
subtitle: One app, one project
category: Devops
layout: snippet
parent: /vercel
description: "Run `vercel link --cwd apps/web --project my-web-app` to link one monorepo app to its Vercel project."
last_verified_with: "Vercel CLI 68.0.0."
created_at: 2026-11-30
updated: 2026-11-30
links:
  - title: Monorepos FAQ
    url: https://vercel.com/docs/monorepos/monorepo-faq
  - title: vercel link
    url: https://vercel.com/docs/cli/link
---

## Monorepo deploys
<!-- {: .-snippets} -->

### Link the app directory
<!-- {: .-snippet} -->

```sh
vercel link --cwd apps/web \
  --project my-web-app
```
<!-- {: data-highlight="vercel link"} -->

**Links one app.** Each app is its own Vercel project with a `.vercel/project.json`. See [vercel link](https://vercel.com/docs/cli/link).

### Deploy from the repo root
<!-- {: .-snippet} -->

```sh
vercel --cwd apps/web \
  --project my-web-app --yes
```
<!-- {: data-highlight="--cwd"} -->

**Runs in the app directory.** `--cwd` changes directory; `--project` names the target project. See [global options](https://vercel.com/docs/cli/global-options#current-working-directory).

### Pick a project by ID
<!-- {: .-snippet} -->

```sh
VERCEL_ORG_ID=team_xxx \
VERCEL_PROJECT_ID=prj_xxx \
  vercel deploy
```
<!-- {: data-highlight="VERCEL_ORG_ID; VERCEL_PROJECT_ID"} -->

**Skips linking.** Both IDs come from the app's `.vercel/project.json`; CI uses them in place of a link. See [Monorepos FAQ](https://vercel.com/docs/monorepos/monorepo-faq).

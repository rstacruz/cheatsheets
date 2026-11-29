---
title: How to pull Vercel environment variables
link_title: Pull Vercel env vars
subtitle: Variables on disk
category: Devops
layout: snippet
last_verified_with: "Vercel CLI 68.0.0."
created_at: 2026-11-30
updated: 2026-11-30
links:
  - title: vercel env
    url: https://vercel.com/docs/cli/env
  - title: Environments
    url: https://vercel.com/docs/deployments/environments
---

## Pull variables
<!-- {: .-snippets} -->

### Pull development values
<!-- {: .-snippet} -->

```sh
vercel env pull .env.local
```
<!-- {: data-highlight="vercel env pull"} -->

**Writes a local file.** Pulled values merge with local-only keys instead of replacing the file. See [vercel env](https://vercel.com/docs/cli/env).

### Pull preview values
<!-- {: .-snippet} -->

```sh
vercel env pull \
  --environment=preview
```
<!-- {: data-highlight="--environment=preview"} -->

**Chooses an environment.** `--environment` also accepts `production` or a custom environment. See [vercel env](https://vercel.com/docs/cli/env).

### Target a branch
<!-- {: .-snippet} -->

```sh
vercel env pull \
  --environment=preview \
  --git-branch=feature-x
```
<!-- {: data-highlight="--git-branch=feature-x"} -->

**Fetches branch values.** Preview variables can be scoped to one Git branch. See [vercel env](https://vercel.com/docs/cli/env).

### Run without a file
<!-- {: .-snippet} -->

```sh
vercel env run -- next dev
```
<!-- {: data-highlight="vercel env run"} -->

**Reads cloud values.** `vercel env run` passes variables straight to a command; `--` separates its flags. See [vercel env](https://vercel.com/docs/cli/env).

---
title: How to deploy a Supabase Edge Function
link_title: Deploy Supabase function
subtitle: Deploy Edge Functions
description: "Run `supabase functions deploy hello-world` to publish one Edge Function to the linked Supabase project."
layout: snippet
parent: /supabase
category: Databases
created_at: 2026-12-02
updated: 2026-12-02
last_verified_with: "Supabase CLI 3.4.0."
links:
  - title: functions deploy reference
    url: https://supabase.com/docs/reference/cli/supabase-functions-deploy
  - title: Supabase cheatsheet
    url: /supabase
---

## Deploying functions
<!-- {: .-snippets} -->

### Deploy one function
<!-- {: .-snippet} -->

```sh
supabase functions deploy hello-world
```
<!-- {: data-highlight="functions deploy"} -->

**Publishes to the linked project.** The name matches a directory under `supabase/functions/`. See [functions deploy](https://supabase.com/docs/reference/cli/supabase-functions-deploy).

### Test before deploying
<!-- {: .-snippet} -->

```sh
supabase functions serve hello-world
```
<!-- {: data-highlight="functions serve"} -->

**Runs the function locally.** The local stack supplies Supabase URLs and keys as environment variables. See [Edge Functions quickstart](https://supabase.com/docs/guides/functions/quickstart).

### Deploy without a prompt
<!-- {: .-snippet} -->

```sh
supabase functions deploy hello-world --yes
```
<!-- {: data-highlight="--yes"} -->

**Works unattended.** Hosted deploys ask for confirmation, and CI cannot answer; `--yes` supplies it. See [migrating to v3](https://supabase.com/docs/guides/local-development/cli/migrating-to-v3#hosted-changes-need-confirmation).

### Deploy every function
<!-- {: .-snippet} -->

```sh
supabase functions deploy
```
<!-- {: data-highlight="supabase functions deploy"} -->

**Deploys all local functions.** Omitting the name uploads every function directory in the project. See [functions deploy](https://supabase.com/docs/reference/cli/supabase-functions-deploy).

### Remove stale functions
<!-- {: .-snippet} -->

```sh
supabase functions deploy --prune --yes
```
<!-- {: data-highlight="--prune"} -->

**Deletes unmatched functions.** `--prune` removes remote functions that have no local source. See [functions deploy](https://supabase.com/docs/reference/cli/supabase-functions-deploy).


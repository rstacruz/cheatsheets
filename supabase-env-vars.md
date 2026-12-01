---
title: How to set Supabase environment variables
link_title: Set Supabase env vars
subtitle: CLI, functions, and client
description: "Put config secrets in `.env` as `env(NAME)` values and function secrets in `supabase/functions/.env`; both need a restart."
layout: snippet
parent: /supabase
category: Databases
created_at: 2026-12-02
updated: 2026-12-02
last_verified_with: "Supabase CLI 3.4.0."
links:
  - title: Edge Function secrets
    url: https://supabase.com/docs/guides/functions/secrets
  - title: Supabase cheatsheet
    url: /supabase
---

## Environment variables
<!-- {: .-snippets} -->

### Configure the CLI
<!-- {: .-snippet} -->

```json
{
  "auth": {
    "external": {
      "github": {
        "client_id": "env(GITHUB_CLIENT_ID)"
      }
    }
  }
}
```
<!-- {: data-highlight="env("} -->

**Reads values from `.env`.** An `env(...)` value in `supabase/config.jsonc` resolves from the project env file on restart. See [CLI config](https://supabase.com/docs/guides/local-development/cli/config).

### Set function secrets locally
<!-- {: .-snippet} -->

```sh
# supabase/functions/.env
STRIPE_SECRET_KEY=sk_test_...
```
<!-- {: data-highlight="supabase/functions/.env"} -->

**Feeds the local runtime.** Edge Functions read this file when the stack starts; a root `.env` does not reach them. See [local secrets](https://supabase.com/docs/guides/functions/secrets#local-secrets).

### Set hosted function secrets
<!-- {: .-snippet} -->

```sh
supabase secrets set \
  STRIPE_SECRET_KEY=sk_live_...
```
<!-- {: data-highlight="supabase secrets set"} -->

**Updates the linked project.** Functions pick up new secrets without a redeploy. See [production secrets](https://supabase.com/docs/guides/functions/secrets#production-secrets).

### Configure a client app
<!-- {: .-snippet} -->

```sh
# .env.local
NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:54321
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=<key>
```
<!-- {: data-highlight="NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY"} -->

**Supplies browser credentials.** Copy local values from `supabase status`, then use hosted values in production. See [Next.js quickstart](https://supabase.com/docs/guides/getting-started/quickstarts/nextjs#5-declare-supabase-environment-variables).

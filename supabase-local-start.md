---
title: How to run Supabase locally
link_title: Run Supabase locally
subtitle: Docker stack in two commands
description: "Run `supabase init` once, then `supabase start` to launch the local stack with Studio at `127.0.0.1:54323`."
layout: snippet
parent: /supabase
category: Databases
created_at: 2026-12-02
updated: 2026-12-02
last_verified_with: "Supabase CLI 3.4.0."
links:
  - title: CLI getting started
    url: https://supabase.com/docs/guides/local-development/cli/getting-started
  - title: Supabase cheatsheet
    url: /supabase
---

## Local stack
<!-- {: .-snippets} -->

### Initialize the project
<!-- {: .-snippet} -->

```sh
supabase init
```
<!-- {: data-highlight="supabase init"} -->

**Creates the config file.** `supabase/config.jsonc` is generated in the app root and is safe to commit. See [set up a local project](https://supabase.com/docs/guides/local-development/cli/getting-started#set-up-a-local-project).

### Start the stack
<!-- {: .-snippet} -->

```sh
supabase start
```
<!-- {: data-highlight="supabase start"} -->

**Starts the full stack.** Docker runs Postgres, Auth, Storage, Studio, and the API gateway; the first start pulls images. See [run a local project](https://supabase.com/docs/guides/local-development/cli/getting-started#running-a-local-supabase-project).

### Show service URLs
<!-- {: .-snippet} -->

```sh
supabase status -o env
```
<!-- {: data-highlight="-o env"} -->

**Prints shell-friendly values.** Use these URLs and keys to configure the client library. See [access local services](https://supabase.com/docs/guides/local-development/cli/getting-started#access-your-projects-services).

### Stop the stack
<!-- {: .-snippet} -->

```sh
supabase stop
```
<!-- {: data-highlight="supabase stop"} -->

**Keeps local data.** Add `--no-backup` to delete the volumes and start with an empty database. See [stop local services](https://supabase.com/docs/guides/local-development/cli/getting-started#stopping-local-services).

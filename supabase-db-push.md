---
title: How to push migrations to a hosted Supabase project
link_title: Push Supabase migrations
subtitle: Deploy migrations to a project
description: "Run `supabase db push --remote --yes` to apply local migrations to a hosted project; preview with `supabase db push --remote --dry-run`."
layout: snippet
parent: /supabase
category: Databases
created_at: 2026-12-02
updated: 2026-12-02
last_verified_with: "Supabase CLI 3.4.0."
links:
  - title: db push reference
    url: https://supabase.com/docs/reference/cli/supabase-db-push
  - title: Supabase cheatsheet
    url: /supabase
---

## Pushing migrations
<!-- {: .-snippets} -->

### Push to the linked project
<!-- {: .-snippet} -->

```sh
supabase db push --remote
```
<!-- {: data-highlight="--remote"} -->

**Targets the hosted database.** A bare push targets the local stack in CLI v3; `--remote` changes the target. See [migrating to v3](https://supabase.com/docs/guides/local-development/cli/migrating-to-v3#database-commands-target-the-local-stack-by-default).

### Preview the changes
<!-- {: .-snippet} -->

```sh
supabase db push --remote --dry-run
```
<!-- {: data-highlight="--dry-run"} -->

**Lists pending migrations.** Nothing is applied, so this is safe before a hosted push. See [db push](https://supabase.com/docs/reference/cli/supabase-db-push).

### Push without a prompt
<!-- {: .-snippet} -->

```sh
supabase db push --remote --yes
```
<!-- {: data-highlight="--yes"} -->

**Works unattended.** Hosted changes ask for confirmation, which CI cannot answer; `--yes` supplies it. See [migrating to v3](https://supabase.com/docs/guides/local-development/cli/migrating-to-v3#hosted-changes-need-confirmation).

### Push to another project
<!-- {: .-snippet} -->

```sh
supabase db push \
  --remote=abcdefghijklmnopqrst
```
<!-- {: data-highlight="--remote=abcdefghijklmnopqrst"} -->

**Selects a project by ref.** Attach the value with `=` rather than a space. See [migrating to v3](https://supabase.com/docs/guides/local-development/cli/migrating-to-v3#database-commands-target-the-local-stack-by-default).

### Include seed data
<!-- {: .-snippet} -->

```sh
supabase db push --remote --include-seed --yes
```
<!-- {: data-highlight="--include-seed"} -->

**Adds configured seed rows.** Without this flag, a push applies migrations only. See [db push](https://supabase.com/docs/reference/cli/supabase-db-push).

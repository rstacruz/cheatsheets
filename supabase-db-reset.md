---
title: How to reset a local Supabase database
link_title: Reset Supabase DB
subtitle: Rebuild the local database
description: "Run `supabase db reset` to replay migrations and the seed file, or use the no-seed flag to skip seeding."
layout: snippet
parent: /supabase
category: Databases
created_at: 2026-12-02
updated: 2026-12-02
last_verified_with: "Supabase CLI 3.4.0."
links:
  - title: db reset reference
    url: https://supabase.com/docs/reference/cli/supabase-db-reset
  - title: Supabase cheatsheet
    url: /supabase
---

## Resetting
<!-- {: .-snippets} -->

### Reset the database
<!-- {: .-snippet} -->

```sh
supabase db reset
```
<!-- {: data-highlight="supabase db reset"} -->

**Replays every migration.** The local database is dropped, migrations are applied, and `supabase/seed.sql` runs last. See [db reset](https://supabase.com/docs/reference/cli/supabase-db-reset).

### Skip the seed
<!-- {: .-snippet} -->

```sh
supabase db reset --no-seed
```
<!-- {: data-highlight="--no-seed"} -->

**Keeps fixtures out.** Use this to test migrations without sample rows. See [db reset](https://supabase.com/docs/reference/cli/supabase-db-reset).

### Use different seed files
<!-- {: .-snippet} -->

```sh
supabase db reset \
  --sql-paths seed.sql \
  --sql-paths fixtures/test.sql
```
<!-- {: data-highlight="--sql-paths"} -->

**Overrides seed paths.** Each flag takes a SQL file or glob relative to `supabase/` and turns seeding on. See [db reset](https://supabase.com/docs/reference/cli/supabase-db-reset).

### Reset a hosted database
<!-- {: .-snippet} -->

```sh
supabase db reset --remote --yes
```
<!-- {: data-highlight="--remote"} -->

**Targets hosted data.** CLI v3 defaults to local; `--remote` selects the linked project and `--yes` confirms the change. See [migrating to v3](https://supabase.com/docs/guides/local-development/cli/migrating-to-v3#database-commands-target-the-local-stack-by-default).

---
title: How to seed a Supabase database
link_title: Seed Supabase database
subtitle: Fixture rows after migrations
description: "Put SQL in `supabase/seed.sql` and run `supabase db reset` to replay migrations and seed rows together."
layout: snippet
parent: /supabase
category: Databases
created_at: 2026-12-02
updated: 2026-12-02
last_verified_with: "Supabase CLI 3.4.0."
links:
  - title: Local database migrations
    url: https://supabase.com/docs/guides/local-development/database-migrations
  - title: Supabase cheatsheet
    url: /supabase
---

## Seeding
<!-- {: .-snippets} -->

### Create a seed file
<!-- {: .-snippet} -->

#### supabase/seed.sql

```sql
insert into public.employees (name)
values ('Erlich Bachman');
```
<!-- {: data-highlight="insert into"} -->

**Runs after migrations.** Put repeatable fixture rows in this file so every reset restores the same data. See [add sample data](https://supabase.com/docs/guides/local-development/database-migrations#add-sample-data).

### Apply the seed
<!-- {: .-snippet} -->

```sh
supabase db reset
```
<!-- {: data-highlight="supabase db reset"} -->

**Rebuilds and seeds.** Reset applies all migrations first, so the tables must exist before the insert. See [add sample data](https://supabase.com/docs/guides/local-development/database-migrations#add-sample-data).

### Use another seed file
<!-- {: .-snippet} -->

```sh
supabase db reset --sql-paths fixtures/test.sql
```
<!-- {: data-highlight="--sql-paths"} -->

**Overrides the default path.** The flag accepts a SQL file or glob relative to `supabase/`, and may be repeated. See [db reset](https://supabase.com/docs/reference/cli/supabase-db-reset).

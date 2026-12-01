---
title: How to generate and apply Drizzle migrations
subtitle: Create and run SQL migrations
link_title: Drizzle migrations
category: Databases
layout: snippet
parent: /drizzle
description: "Run `npx drizzle-kit generate --name add_posts` to write SQL, then `npx drizzle-kit migrate` to apply it."
created_at: 2026-12-02
updated: 2026-12-02
last_verified_with: "drizzle-kit 0.31.11."
links:
  - title: generate
    url: https://orm.drizzle.team/docs/drizzle-kit-generate
  - title: migrate
    url: https://orm.drizzle.team/docs/drizzle-kit-migrate
---

## Migrations
<!-- {: .-snippets} -->

### Generate a migration
<!-- {: .-snippet} -->

```bash
npx drizzle-kit generate --name add_posts
```
<!-- {: data-highlight="generate"} -->

**Writes versioned SQL.** The file lands in `drizzle/` with a snapshot under `drizzle/meta/`. See [generate](https://orm.drizzle.team/docs/drizzle-kit-generate).

### Apply migrations
<!-- {: .-snippet} -->

```bash
npx drizzle-kit migrate
```
<!-- {: data-highlight="migrate"} -->

**Applies pending SQL.** Migrations run in order and are tracked in `__drizzle_migrations`. See [migrate](https://orm.drizzle.team/docs/drizzle-kit-migrate).

### Create an empty migration
<!-- {: .-snippet} -->

```bash
npx drizzle-kit generate --custom
```
<!-- {: data-highlight="--custom"} -->

**Adds a blank file.** Use it for data backfills or hand-written DDL. See [generate](https://orm.drizzle.team/docs/drizzle-kit-generate).

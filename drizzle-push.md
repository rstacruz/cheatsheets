---
title: How to push a Drizzle schema to Postgres
subtitle: Sync a schema without migrations
link_title: Drizzle push schema
category: Databases
layout: snippet
parent: /drizzle
description: "Run `npx drizzle-kit push` to sync a schema without migration files; the command prompts before data loss."
created_at: 2026-12-02
updated: 2026-12-02
last_verified_with: "drizzle-kit 0.31.11."
links:
  - title: push
    url: https://orm.drizzle.team/docs/drizzle-kit-push
---

## Push
<!-- {: .-snippets} -->

### Sync the schema
<!-- {: .-snippet} -->

```bash
npx drizzle-kit push
```
<!-- {: data-highlight="push"} -->

**Syncs without files.** The CLI prompts before statements that lose data. See [push](https://orm.drizzle.team/docs/drizzle-kit-push).

### Approve data loss
<!-- {: .-snippet} -->

```bash
npx drizzle-kit push --force
```
<!-- {: data-highlight="--force"} -->

**Skips confirmation.** Only use `--force` when data loss is intended. See [push](https://orm.drizzle.team/docs/drizzle-kit-push).

### Print every statement
<!-- {: .-snippet} -->

```bash
npx drizzle-kit push --verbose
```
<!-- {: data-highlight="--verbose"} -->

**Shows the SQL.** Useful for reviewing what the push will change. See [push](https://orm.drizzle.team/docs/drizzle-kit-push).

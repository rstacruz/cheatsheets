---
title: How to sync a Prisma schema without migrations
subtitle: Sync schema without migrations
link_title: Prisma push schema
category: Databases
layout: snippet
parent: /prisma
description: "Run `npx prisma@prev db push` to sync the schema without migrations; add `npx prisma@prev db push --accept-data-loss` only when data loss is intentional."
created_at: 2026-11-30
updated: 2026-11-30
last_verified_with: "Prisma ORM 7.10.1."
links:
  - title: prisma db push
    url: https://www.prisma.io/docs/cli/v7/db/push
---

## Push
<!-- {: .-snippets} -->

### Push the schema
<!-- {: .-snippet} -->

#### Command

```bash
npx prisma@prev db push
```
<!-- {: data-highlight="db push"} -->


#### Output

```text
SQLite database x.db created at file:./x.db
```

**Syncs without migrations.** Best for prototyping. In v7, the client is not regenerated automatically. See [prisma db push](https://www.prisma.io/docs/cli/v7/db/push).

### Accept data loss
<!-- {: .-snippet} -->

```bash
npx prisma@prev db push --accept-data-loss
```
<!-- {: data-highlight="--accept-data-loss"} -->

**Overrides loss warnings.** Use only when the schema change intentionally drops data. See [prisma db push](https://www.prisma.io/docs/cli/v7/db/push).

---
title: How to reset a Prisma database
subtitle: Replay migrations from scratch
link_title: Prisma reset database
category: Databases
layout: snippet
parent: /prisma
description: "Run `npx prisma@prev migrate reset` to drop the database and replay every migration, or `prisma db push --force-reset` to rebuild it from the schema."
created_at: 2026-11-30
updated: 2026-11-30
last_verified_with: "Prisma ORM 7.10.1."
links:
  - title: prisma migrate reset
    url: https://www.prisma.io/docs/cli/v7/migrate/reset
  - title: prisma db push
    url: https://www.prisma.io/docs/cli/v7/db/push
---

## Reset
<!-- {: .-snippets} -->

### Replay all migrations
<!-- {: .-snippet} -->

```bash
npx prisma@prev migrate reset
```
<!-- {: data-highlight="migrate reset"} -->

**Drops all data.** Deletes the database, then replays every migration; development only. See [prisma migrate reset](https://www.prisma.io/docs/cli/v7/migrate/reset).

### Recreate from the schema
<!-- {: .-snippet} -->

```bash
npx prisma@prev db push --force-reset
```
<!-- {: data-highlight="--force-reset"} -->

**Drops and rebuilds.** The database is recreated from the schema with no migration history. See [prisma db push](https://www.prisma.io/docs/cli/v7/db/push).

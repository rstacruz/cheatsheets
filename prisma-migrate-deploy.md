---
title: How to deploy Prisma migrations
subtitle: Apply migrations in production
link_title: Prisma deploy migrations
category: Databases
layout: snippet
created_at: 2026-11-30
updated: 2026-11-30
last_verified_with: "Prisma ORM 7.10.1."
links:
  - title: prisma migrate deploy
    url: https://www.prisma.io/docs/cli/v7/migrate/deploy
  - title: prisma migrate status
    url: https://www.prisma.io/docs/cli/v7/migrate/status
---

## Deploy
<!-- {: .-snippets} -->

### Apply pending migrations
<!-- {: .-snippet} -->

```bash
npx prisma@prev migrate deploy
```
<!-- {: data-highlight="migrate deploy"} -->

**Updates the database.** Pending migrations apply without drift checks or database resets. See [prisma migrate deploy](https://www.prisma.io/docs/cli/v7/migrate/deploy).

### Check migration status
<!-- {: .-snippet} -->

```bash
npx prisma@prev migrate status
```
<!-- {: data-highlight="migrate status"} -->

**Shows migration state.** Lists which migrations are applied and which are pending. See [prisma migrate status](https://www.prisma.io/docs/cli/v7/migrate/status).

### Mark one as applied
<!-- {: .-snippet} -->

```bash
npx prisma@prev migrate resolve \
  --applied 20260101_init
```
<!-- {: data-highlight="--applied"} -->

**Records a manual fix.** Use after applying a failed migration by hand. See [prisma migrate resolve](https://www.prisma.io/docs/cli/v7/migrate/resolve).

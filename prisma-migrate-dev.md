---
title: How to create a Prisma migration
subtitle: Create and apply migrations
link_title: Prisma create migration
category: Databases
layout: snippet
parent: /prisma
description: "Run `npx prisma@prev migrate dev --name add_email` to create and apply a migration; use `npx prisma@prev migrate dev --create-only` to review SQL first."
created_at: 2026-11-30
updated: 2026-11-30
last_verified_with: "Prisma ORM 7.10.1."
links:
  - title: prisma migrate dev
    url: https://www.prisma.io/docs/cli/v7/migrate/dev
---

## Migrate
<!-- {: .-snippets} -->

### Create and apply
<!-- {: .-snippet} -->

#### Command

```bash
npx prisma@prev migrate dev --name add_email
```
<!-- {: data-highlight="migrate dev"} -->


#### Output

```text
migrations/
  └─ 20261129203505_init/
    └─ migration.sql

Your database is now in sync with your schema.
```

**Creates a migration.** Compares the schema with the shadow database, writes SQL, and applies it. See [prisma migrate dev](https://www.prisma.io/docs/cli/v7/migrate/dev).

### Create without applying
<!-- {: .-snippet} -->

```bash
npx prisma@prev migrate dev --create-only
```
<!-- {: data-highlight="--create-only"} -->

**Writes SQL only.** Review the migration file, then run `migrate dev` to apply it. See [prisma migrate dev](https://www.prisma.io/docs/cli/v7/migrate/dev).

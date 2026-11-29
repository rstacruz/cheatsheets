---
title: How to introspect a database into Prisma
subtitle: Generate schema from database
link_title: Prisma introspect database
category: Databases
layout: snippet
created_at: 2026-11-30
updated: 2026-11-30
last_verified_with: "Prisma ORM 7.10.1."
links:
  - title: prisma db pull
    url: https://www.prisma.io/docs/cli/v7/db/pull
---

## Introspect
<!-- {: .-snippets} -->

### Write models from the database
<!-- {: .-snippet} -->

```bash
npx prisma@prev db pull
```
<!-- {: data-highlight="db pull"} -->

**Replaces the schema file.** Commit custom edits first; `db pull` overwrites them. See [prisma db pull](https://www.prisma.io/docs/cli/v7/db/pull).

### Print instead of writing
<!-- {: .-snippet} -->

```bash
npx prisma@prev db pull --print
```
<!-- {: data-highlight="--print"} -->

**Prints the schema.** Inspect generated models without changing your file. See [prisma db pull](https://www.prisma.io/docs/cli/v7/db/pull).

### Ignore the current schema
<!-- {: .-snippet} -->

```bash
npx prisma@prev db pull --force
```
<!-- {: data-highlight="--force"} -->

**Overwrites custom edits.** Use when the database should win. See [prisma db pull](https://www.prisma.io/docs/cli/v7/db/pull).

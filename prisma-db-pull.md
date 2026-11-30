---
title: How to introspect a database into Prisma
subtitle: Generate schema from database
link_title: Prisma introspect database
category: Databases
layout: snippet
parent: /prisma
description: "Run `npx prisma@prev db pull` to write introspected models into the schema; use `npx prisma@prev db pull --print` to preview them first."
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

**Writes models from the database.** It merges where it can; commit manual edits first. See [prisma db pull](https://www.prisma.io/docs/cli/v7/db/pull).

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

**Ignores custom edits.** Use when the database should win instead of merging. See [prisma db pull](https://www.prisma.io/docs/cli/v7/db/pull).

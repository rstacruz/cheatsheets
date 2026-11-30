---
title: How to load relations with Prisma queries
subtitle: Query related records
link_title: Prisma include relations
category: Databases
layout: snippet
parent: /prisma
description: "Query with `include: { posts: true }` to load related rows, or nest `select` to limit the fields returned from each relation."
created_at: 2026-11-30
updated: 2026-11-30
last_verified_with: "Prisma ORM 7.10.1."
links:
  - title: Select fields
    url: https://www.prisma.io/docs/orm/v7/prisma-client/queries/select-fields
  - title: Relation queries
    url: https://www.prisma.io/docs/orm/v7/prisma-client/queries/relation-queries
---

## Relations
<!-- {: .-snippets} -->

### Include a relation
<!-- {: .-snippet} -->

```ts
const user = await prisma.user.findUnique({
  where: { id: 1 },
  include: { posts: true }
})
```
<!-- {: data-highlight="include:"} -->

**Loads related rows.** Without `include`, queries return scalar fields only. See [Select fields](https://www.prisma.io/docs/orm/v7/prisma-client/queries/select-fields).

### Select nested fields
<!-- {: .-snippet} -->

```ts
const user = await prisma.user.findFirst({
  select: {
    email: true,
    posts: { select: { title: true } }
  }
})
```
<!-- {: data-highlight="select:"} -->

**Limits the payload.** Nest `select` inside a relation to pick its fields. See [Select fields](https://www.prisma.io/docs/orm/v7/prisma-client/queries/select-fields).

### Filter by a relation
<!-- {: .-snippet} -->

```ts
const users = await prisma.user.findMany({
  where: {
    posts: { some: { published: true } }
  }
})
```
<!-- {: data-highlight="posts: { some:"} -->

**Matches related rows.** `some` requires at least one matching post. See [Relation queries](https://www.prisma.io/docs/orm/v7/prisma-client/queries/relation-queries).

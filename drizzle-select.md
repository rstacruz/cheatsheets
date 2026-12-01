---
title: How to select rows with Drizzle
subtitle: Query typed PostgreSQL rows
link_title: Drizzle select rows
category: Databases
layout: snippet
parent: /drizzle
description: "Use `db.select().from(users)` to fetch rows, then add `where()`, `orderBy()`, or joins."
created_at: 2026-12-02
updated: 2026-12-02
last_verified_with: "Drizzle ORM 0.45.4."
links:
  - title: Select
    url: https://orm.drizzle.team/docs/select
  - title: Joins
    url: https://orm.drizzle.team/docs/joins
---

## Select
<!-- {: .-snippets} -->

### Select columns
<!-- {: .-snippet} -->

```ts
await db.select({
  id: users.id,
  name: users.name
}).from(users)
```
<!-- {: data-highlight="db.select("} -->

#### Output

```text
[{"id":1,"name":"Ada"}]
```

**Fetches chosen columns.** The result type contains only the selected fields. See [Select](https://orm.drizzle.team/docs/select).

### Filter and sort
<!-- {: .-snippet} -->

```ts
import { desc, eq } from 'drizzle-orm'

await db.select().from(users)
  .where(eq(users.role, 'user'))
  .orderBy(desc(users.id))
  .limit(10)
```
<!-- {: data-highlight=".where(; .orderBy("} -->

**Filters and sorts rows.** Chain options before awaiting the promise. See [Operators](https://orm.drizzle.team/docs/operators).

### Join tables
<!-- {: .-snippet} -->

```ts
import { eq } from 'drizzle-orm'

await db.select({
  title: posts.title,
  author: users.name
}).from(posts)
  .innerJoin(
    users,
    eq(posts.authorId, users.id)
  )
```
<!-- {: data-highlight=".innerJoin("} -->

**Combines two tables.** `innerJoin()` keeps rows with matches on both sides. See [Joins](https://orm.drizzle.team/docs/joins).

### Count rows
<!-- {: .-snippet} -->

```ts
import { sql } from 'drizzle-orm'

await db.select({
  count: sql<number>`cast(count(*) as int)`
}).from(posts)
```
<!-- {: data-highlight="count(*)"} -->

#### Output

```text
[{"count":1}]
```

**Counts rows as a number.** The cast keeps node-postgres from returning a string. See [Select](https://orm.drizzle.team/docs/select).

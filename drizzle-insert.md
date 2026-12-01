---
title: How to insert rows with Drizzle
subtitle: Insert and return rows
link_title: Drizzle insert rows
category: Databases
layout: snippet
parent: /drizzle
description: "Call `db.insert(users).values({ ... }).returning()` to add a row and read generated columns in one statement."
created_at: 2026-12-02
updated: 2026-12-02
last_verified_with: "Drizzle ORM 0.45.4."
links:
  - title: Insert
    url: https://orm.drizzle.team/docs/insert
---

## Insert
<!-- {: .-snippets} -->

### Insert and return a row
<!-- {: .-snippet} -->

```ts
const [user] = await db.insert(users).values({
  name: 'Ada',
  email: 'ada@example.com'
}).returning({ id: users.id, name: users.name })
```
<!-- {: data-highlight=".returning("} -->

#### Output

```text
[{"id":1,"name":"Ada"}]
```

**Reads generated values.** `returning()` adds a `RETURNING` clause to the insert. See [Insert](https://orm.drizzle.team/docs/insert).

### Insert many rows
<!-- {: .-snippet} -->

```ts
await db.insert(users).values([
  { name: 'Ada', email: 'ada@example.com' },
  { name: 'Grace', email: 'grace@example.com' }
])
```
<!-- {: data-highlight=".values("} -->

**Uses one statement.** A values array inserts multiple rows at once. See [Insert](https://orm.drizzle.team/docs/insert).

### Upsert a row
<!-- {: .-snippet} -->

```ts
await db.insert(users).values({
  name: 'Ada L.',
  email: 'ada@example.com'
}).onConflictDoUpdate({
  target: users.email,
  set: { name: 'Ada L.' }
})
```
<!-- {: data-highlight="onConflictDoUpdate("} -->

**Updates on conflict.** `target` names the unique column that triggers it. See [Insert](https://orm.drizzle.team/docs/insert).

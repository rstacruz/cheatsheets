---
title: How to define relations in Drizzle
subtitle: Link tables with foreign keys
link_title: Drizzle relations
category: Databases
layout: snippet
parent: /drizzle
description: "Define a foreign key with `integer('author_id').references()`, then add `relations()` helpers so `db.query` can load related rows."
created_at: 2026-12-02
updated: 2026-12-02
last_verified_with: "Drizzle ORM 0.45.4."
links:
  - title: Relations
    url: https://orm.drizzle.team/docs/relations
  - title: Relational queries
    url: https://orm.drizzle.team/docs/rqb
---

## Relations
<!-- {: .-snippets} -->

### One to many
<!-- {: .-snippet} -->

```ts
import { relations } from 'drizzle-orm'
import {
  integer, pgTable, serial
} from 'drizzle-orm/pg-core'

export const users = pgTable('users', {
  id: serial('id').primaryKey()
})

export const posts = pgTable('posts', {
  id: serial('id').primaryKey(),
  authorId: integer('author_id')
    .references(() => users.id)
})

export const usersRelations = relations(
  users,
  ({ many }) => ({ posts: many(posts) })
)

export const postsRelations = relations(
  posts,
  ({ one }) => ({
    author: one(users, {
      fields: [posts.authorId],
      references: [users.id]
    })
  })
)
```
<!-- {: data-highlight=".references("} -->

**Links parent to child.** The foreign key lives on `posts`; `many(posts)` names the reverse side. See [Relations](https://orm.drizzle.team/docs/relations).

### One to one
<!-- {: .-snippet} -->

```ts
export const profiles = pgTable('profiles', {
  id: serial('id').primaryKey(),
  userId: integer('user_id')
    .notNull()
    .unique()
    .references(() => users.id)
})

export const profilesRelations = relations(
  profiles,
  ({ one }) => ({
    user: one(users, {
      fields: [profiles.userId],
      references: [users.id]
    })
  })
)
```
<!-- {: data-highlight=".unique()"} -->

**Restricts to one row.** A unique foreign key makes the relation one-to-one. See [Relations](https://orm.drizzle.team/docs/relations).

### Load related rows
<!-- {: .-snippet} -->

```ts
await db.query.users.findMany({
  with: {
    posts: true
  }
})
```
<!-- {: data-highlight="findMany("} -->

**Reads nested rows.** Requires `{ schema }` when the `db` is created. See [Relational queries](https://orm.drizzle.team/docs/rqb).

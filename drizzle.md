---
title: Drizzle
subtitle: Type-safe SQL ORM
description: "Drizzle: define `pgTable` schemas, run `drizzle-kit generate` and `migrate`, query with `db.select()`, `db.query.users.findMany()`, and transactions."
category: Databases
logo: { set: icon-park-outline, name: data-server }
created_at: 2026-12-02
updated: 2026-12-02
tier: t2
last_verified_at: 2026-12-02
last_verified_with: "Drizzle ORM 0.45.4, drizzle-kit 0.31.11."
fragments:
  - "pgTable("
  - "serial("
  - "text("
  - ".notNull()"
  - ".default("
  - "pgEnum("
  - "relations("
  - "references("
  - "generate"
  - "migrate"
  - "push"
  - "pull"
  - "studio"
  - "db.select({"
  - ".where("
  - ".returning()"
  - "findMany("
  - "db.transaction("
keywords: [Drizzle ORM, drizzle-kit, migrations, relations, queries, PostgreSQL]
intro: |
  [Drizzle ORM](https://orm.drizzle.team/docs/overview) is a TypeScript ORM that turns typed schemas into SQL. This sheet covers PostgreSQL schemas, migrations, queries, and transactions.
links:
  - title: Drizzle ORM docs
    url: https://orm.drizzle.team/docs/overview
  - title: drizzle-kit CLI
    url: https://orm.drizzle.team/docs/kit-overview
  - title: PostgreSQL columns
    url: https://orm.drizzle.team/docs/column-types/pg
  - title: Relational queries
    url: https://orm.drizzle.team/docs/rqb
---

## Setup

### Install

```bash
npm install drizzle-orm pg
npm install -D drizzle-kit @types/pg dotenv
```
<!-- {: data-highlight="drizzle-orm"} -->

Upstream docs now show `drizzle-orm@rc` (v1 RC); these examples target stable 0.45. See: [Get started with PostgreSQL](https://orm.drizzle.team/docs/get-started-postgresql)

### Connect to Postgres

```ts
import 'dotenv/config'
import { Pool } from 'pg'
import { drizzle } from 'drizzle-orm/node-postgres'
import * as schema from './schema'

const pool = new Pool({
  connectionString: process.env.DATABASE_URL
})

export const db = drizzle(pool, { schema })
```
<!-- {: data-highlight="drizzle(pool"} -->

Passing `schema` enables relational queries such as `db.query.users.findMany()`. See: [Get started with PostgreSQL](https://orm.drizzle.team/docs/get-started-postgresql)

### Configure drizzle-kit

```ts
import 'dotenv/config'
import { defineConfig } from 'drizzle-kit'

export default defineConfig({
  dialect: 'postgresql',
  schema: './src/db/schema.ts',
  out: './drizzle',
  dbCredentials: {
    url: process.env.DATABASE_URL!
  }
})
```
<!-- {: data-highlight="defineConfig("} -->

The config points the CLI at the schema, migrations folder, and database. See: [drizzle.config.ts](https://orm.drizzle.team/docs/drizzle-config-file)

## drizzle-kit commands
<!-- {: .-three-column} -->

### Generate a migration

```bash
npx drizzle-kit generate --name add_posts
```
<!-- {: data-highlight="generate"} -->

Writes a versioned SQL file into `drizzle/`; `--custom` makes an empty one. See: [generate](https://orm.drizzle.team/docs/drizzle-kit-generate)

### Apply migrations

```bash
npx drizzle-kit migrate
```
<!-- {: data-highlight="migrate"} -->

Applies pending migrations in order using the config's credentials. See: [migrate](https://orm.drizzle.team/docs/drizzle-kit-migrate)

### Sync the schema

```bash
npx drizzle-kit push
```
<!-- {: data-highlight="push"} -->

Syncs the schema without migration files; `--force` auto-approves data loss. See: [push](https://orm.drizzle.team/docs/drizzle-kit-push)

### Check history

```bash
npx drizzle-kit check
```
<!-- {: data-highlight="check"} -->

Detects conflicting migration histories after a rebase. See: [check](https://orm.drizzle.team/docs/drizzle-kit-check)

### Introspect

```bash
npx drizzle-kit pull
```
<!-- {: data-highlight="pull"} -->

Generates schema files from tables that already exist. See: [pull](https://orm.drizzle.team/docs/drizzle-kit-pull)

### Open Studio

```bash
npx drizzle-kit studio
```
<!-- {: data-highlight="studio"} -->

Opens Studio on the default port 4983. See: [Studio](https://orm.drizzle.team/docs/drizzle-kit-studio)

## Schema

### Table

```ts
import { pgTable, serial, text } from 'drizzle-orm/pg-core'

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  email: text('email').notNull().unique()
})
```
<!-- {: data-highlight="pgTable("} -->

A table's object keys become its inferred TypeScript row type. See: [SQL schema declaration](https://orm.drizzle.team/docs/sql-schema-declaration)

### Column types

| Builder | SQL type |
| --- | --- |
| `serial('id')` | auto-increment integer |
| `integer('n')` | 32-bit integer |
| `text('bio')` | unlimited text |
| `varchar('s', { length: 20 })` | bounded text |
| `boolean('ok')` | true or false |
| --- | --- |
| `timestamp('at')` | date and time |
| `jsonb('data')` | JSON object |
| `numeric('price')` | exact decimal |
<!-- {: .-headers} -->

Builders come from `drizzle-orm/pg-core`. See: [PostgreSQL column types](https://orm.drizzle.team/docs/column-types/pg)

### Defaults and constraints

```ts
import {
  pgTable, serial, text, timestamp
} from 'drizzle-orm/pg-core'

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  email: text('email').notNull().unique(),
  createdAt: timestamp('created_at').defaultNow().notNull()
})
```
<!-- {: data-highlight=".primaryKey(); .unique(); .defaultNow()"} -->

Column builders chain constraints in any order before the table is defined. See: [Indexes and constraints](https://orm.drizzle.team/docs/indexes-constraints)

### Indexes

```ts
import {
  boolean, index, integer, pgTable, serial, text, uniqueIndex
} from 'drizzle-orm/pg-core'

export const posts = pgTable('posts', {
  id: serial('id').primaryKey(),
  slug: text('slug').notNull(),
  title: text('title').notNull(),
  published: boolean('published').default(false).notNull(),
  authorId: integer('author_id')
}, (table) => [
  index('posts_author_idx').on(table.authorId),
  uniqueIndex('posts_slug_unique').on(table.slug)
])
```
<!-- {: data-highlight="index(; uniqueIndex("} -->

The third argument adds database indexes to a table. See: [Indexes and constraints](https://orm.drizzle.team/docs/indexes-constraints)

### Enums

```ts
import { pgEnum, pgTable, serial } from 'drizzle-orm/pg-core'

export const role = pgEnum('role', ['user', 'admin'])

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  role: role('role').default('user').notNull()
})
```
<!-- {: data-highlight="pgEnum("} -->

`pgEnum` creates a PostgreSQL enum type reused across tables. See: [PostgreSQL column types](https://orm.drizzle.team/docs/column-types/pg)

### Relations

```ts
import { relations } from 'drizzle-orm'
import {
  boolean, integer, pgTable, serial, text
} from 'drizzle-orm/pg-core'

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  name: text('name').notNull()
})
export const posts = pgTable('posts', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  published: boolean('published').default(false).notNull(),
  authorId: integer('author_id').references(() => users.id)
})

export const usersRelations = relations(users, ({ many }) => ({
  posts: many(posts)
}))
export const postsRelations = relations(posts, ({ one }) => ({
  author: one(users, {
    fields: [posts.authorId],
    references: [users.id]
  })
}))
```
<!-- {: data-highlight="relations(; references("} -->

The foreign key enforces the link; `relations()` names it for nested queries. See: [Relations](https://orm.drizzle.team/docs/relations)

## Queries

### Select columns

```ts
const rows = await db.select({
  id: users.id,
  name: users.name
}).from(users)
```
<!-- {: data-highlight="db.select("} -->

Pick columns to limit what the query fetches and infers. See: [Select](https://orm.drizzle.team/docs/select)

### Filter and sort

```ts
import { and, desc, eq } from 'drizzle-orm'

await db.select().from(posts)
  .where(and(eq(posts.published, true), eq(posts.authorId, 1)))
  .orderBy(desc(posts.id))
  .limit(10)
```
<!-- {: data-highlight=".where(; .orderBy("} -->

Operators such as `eq` and `and` build the filter; `desc` sorts the result. See: [Operators](https://orm.drizzle.team/docs/operators)

### Insert and return a row

```ts
const [user] = await db.insert(users).values({
  name: 'Ada',
  email: 'ada@example.com'
}).returning({ id: users.id })
```
<!-- {: data-highlight=".values(; .returning("} -->

`returning()` reads generated values back in the same statement. See: [Insert](https://orm.drizzle.team/docs/insert)

### Upsert

```ts
await db.insert(users).values({
  name: 'Ada',
  email: 'ada@example.com'
}).onConflictDoUpdate({
  target: users.email,
  set: { name: 'Ada Lovelace' }
})
```
<!-- {: data-highlight="onConflictDoUpdate("} -->

Use `onConflictDoNothing()` to skip a conflicting row instead. See: [Insert](https://orm.drizzle.team/docs/insert)

### Update

```ts
import { eq } from 'drizzle-orm'

await db.update(posts)
  .set({ published: true })
  .where(eq(posts.id, 2))
  .returning({ id: posts.id })
// [{ id: 2 }]
```
<!-- {: data-highlight="db.update("} -->

Without `where()`, the update applies to every row in the table. See: [Update](https://orm.drizzle.team/docs/update)

### Delete

```ts
import { eq } from 'drizzle-orm'

await db.delete(posts)
  .where(eq(posts.id, 3))
  .returning({ id: posts.id })
// [{ id: 3 }]
```
<!-- {: data-highlight="db.delete("} -->

Add `returning()` when the deleted values are needed by the caller. See: [Delete](https://orm.drizzle.team/docs/delete)

### Count

```ts
import { sql } from 'drizzle-orm'

await db.select({
  count: sql<number>`cast(count(*) as int)`
}).from(posts)
// [{ count: 2 }]
```
<!-- {: data-highlight="count(*)"} -->

The cast keeps `count(*)` an integer instead of a bigint string. See: [Select](https://orm.drizzle.team/docs/select)

## Joins and relations

### Inner join

```ts
import { eq } from 'drizzle-orm'

await db.select({
  title: posts.title,
  author: users.name
}).from(posts)
  .innerJoin(users, eq(posts.authorId, users.id))
```
<!-- {: data-highlight=".innerJoin("} -->

The join condition uses the same operators as a `where()` clause. See: [Joins](https://orm.drizzle.team/docs/joins)

### Load related rows

```ts
await db.query.users.findMany({
  with: {
    posts: true
  }
})
```
<!-- {: data-highlight="findMany("} -->

Requires `relations()` and a `db` created with the schema object. See: [Relational queries](https://orm.drizzle.team/docs/rqb)

### Filtered nested reads

```ts
await db.query.users.findFirst({
  where: eq(users.id, 1),
  columns: { name: true },
  with: {
    posts: {
      where: eq(posts.published, true),
      columns: { title: true }
    }
  }
})
```
<!-- {: data-highlight="with:; where:"} -->

Each nested relation accepts its own `where` and `columns` options. See: [Relational queries](https://orm.drizzle.team/docs/rqb)

## Transactions

### Commit together

```ts
await db.transaction(async (tx) => {
  await tx.insert(users).values({
    name: 'Lin', email: 'lin@example.com'
  })
})
```
<!-- {: data-highlight="db.transaction("} -->

All statements share one connection and commit when the callback returns. See: [Transactions](https://orm.drizzle.team/docs/transactions)

### Roll back

```ts
await db.transaction(async (tx) => {
  await tx.insert(users).values({
    name: 'Temp', email: 'temp@example.com'
  })
  tx.rollback()
})
// throws TransactionRollbackError
```
<!-- {: data-highlight="tx.rollback("} -->

`tx.rollback()` throws `TransactionRollbackError` and discards the writes. See: [Transactions](https://orm.drizzle.team/docs/transactions)

## Also see

#### Companion recipes

- [Generate a Drizzle migration](./drizzle-migrate)
- [Sync a Drizzle schema](./drizzle-push)
- [Define Drizzle relations](./drizzle-relations)
- [Select columns with Drizzle](./drizzle-select)
- [Insert and return a row with Drizzle](./drizzle-insert)
- [Commit a Drizzle transaction](./drizzle-transaction)
- [Open Drizzle Studio](./drizzle-studio)
<!-- {: .-also-see} -->

#### Related sheets

- [Prisma cheatsheet](./prisma)
- [TypeScript cheatsheet](./typescript)
- [PostgreSQL cheatsheet](./postgresql)

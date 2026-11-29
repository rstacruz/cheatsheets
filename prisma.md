---
title: Prisma
subtitle: Type-safe database ORM
category: Databases
logo: { src: /assets/logos/prisma.svg }
created_at: 2026-11-30
updated: 2026-11-30
tier: t2
last_verified_at: 2026-11-30
last_verified_with: "Prisma ORM 7.10.1."
fragments:
  - "npx prisma init"
  - "migrate dev"
  - "migrate deploy"
  - "db push"
  - "db pull"
  - "db seed"
  - "prisma generate"
  - "model User"
  - "@id"
  - "@unique"
  - "@relation"
  - "findMany()"
  - "include:"
  - "where:"
  - "create:"
  - "@@index"
intro: |
  [Prisma ORM 7](https://www.prisma.io/docs/orm/v7) is a type-safe ORM
  for Node.js and TypeScript. This sheet covers the CLI, schema, migrations,
  and Prisma Client queries.
links:
  - title: Prisma ORM 7 docs
    url: https://www.prisma.io/docs/orm/v7
  - title: CLI reference
    url: https://www.prisma.io/docs/cli
  - title: Prisma schema reference
    url: https://www.prisma.io/docs/orm/v7/reference/prisma-schema-reference
  - title: Prisma Client API
    url: https://www.prisma.io/docs/orm/v7/reference/prisma-client-reference
---

## Setup

### Initialize

```bash
# install the CLI
npm install -D prisma
```

```bash
# scaffold schema and config
npx prisma init --datasource-provider postgresql
```
<!-- {: data-highlight="npx prisma init"} -->

Creates `prisma/schema.prisma` and `prisma.config.ts`. See: [prisma init](https://www.prisma.io/docs/cli/v7/init)

### Configure the connection

```ts
import { defineConfig, env } from 'prisma/config'

export default defineConfig({
  schema: 'prisma/schema.prisma',
  datasource: { url: env('DATABASE_URL') }
})
```
<!-- {: data-highlight="env('DATABASE_URL')"} -->

In v7, the datasource URL lives in the config, not the schema. See: [prisma.config.ts](https://www.prisma.io/docs/orm/v7/prisma-client/setup-and-configuration/databases-connections)

### Connect the client

```ts
import { PrismaClient } from './generated/client'
import { PrismaPg } from '@prisma/adapter-pg'

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL
})

const prisma = new PrismaClient({ adapter })
```
<!-- {: data-highlight="new PrismaClient"} -->

Requires ESM (`"type": "module"`) and a driver adapter. See: [Database connections](https://www.prisma.io/docs/orm/v7/prisma-client/setup-and-configuration/databases-connections)

### Generate the client

```bash
npx prisma generate
```
<!-- {: data-highlight="npx prisma generate"} -->

Run it after schema changes; v7 does not generate automatically. See: [prisma generate](https://www.prisma.io/docs/cli/v7/generate)

## Migrations

### Create and apply

```bash
npx prisma migrate dev --name add_email
```
<!-- {: data-highlight="migrate dev"} -->

For development only. Writes SQL from schema changes and applies it. See: [prisma migrate dev](https://www.prisma.io/docs/cli/v7/migrate/dev)

### Create without applying

```bash
npx prisma migrate dev --create-only
```
<!-- {: data-highlight="--create-only"} -->

Review the SQL, then run `migrate dev` to apply it. See: [prisma migrate dev](https://www.prisma.io/docs/cli/v7/migrate/dev)

### Deploy

```bash
npx prisma migrate deploy
```
<!-- {: data-highlight="migrate deploy"} -->

For staging and production. Skips drift checks and resets. See: [prisma migrate deploy](https://www.prisma.io/docs/cli/v7/migrate/deploy)

### Check and fix status

#### Status

```bash
npx prisma migrate status
```
<!-- {: data-highlight="migrate status"} -->

#### Resolve

```bash
npx prisma migrate resolve --applied 20260101_init
```
<!-- {: data-highlight="migrate resolve"} -->

`resolve` records a manual fix as applied or rolled back. See: [migrate status](https://www.prisma.io/docs/cli/v7/migrate/status)

### Reset

```bash
npx prisma migrate reset
```
<!-- {: data-highlight="migrate reset"} -->

Drops all data and replays every migration; development only. See: [prisma migrate reset](https://www.prisma.io/docs/cli/v7/migrate/reset)

## Database actions
<!-- {: .-three-column} -->

### Push the schema

```bash
npx prisma db push
```
<!-- {: data-highlight="db push"} -->

Syncs the schema without migration files. See: [prisma db push](https://www.prisma.io/docs/cli/v7/db/push)

### Introspect

```bash
npx prisma db pull
```
<!-- {: data-highlight="db pull"} -->

Overwrites the schema with models from the database. See: [prisma db pull](https://www.prisma.io/docs/cli/v7/db/pull)

### Seed

```bash
npx prisma db seed
```
<!-- {: data-highlight="db seed"} -->

Runs the seed command from `prisma.config.ts`. See: [Seeding](https://www.prisma.io/docs/orm/v7/prisma-migrate/workflows/seeding)

### Raw SQL

```bash
npx prisma db execute --file ./script.sql
```
<!-- {: data-highlight="db execute"} -->

Runs a SQL file against the configured database. See: [prisma db execute](https://www.prisma.io/docs/cli/v7/db/execute)

## Schema

### Model

```prisma
model User {
  id    Int     @id @default(autoincrement())
  email String  @unique
  posts Post[]
}
```
<!-- {: data-highlight="model User"} -->

A model maps to a table; fields map to columns. See: [Models](https://www.prisma.io/docs/orm/v7/prisma-schema/data-model/models)

### Generator

```prisma
generator client {
  provider = "prisma-client"
  output   = "./generated"
}
```
<!-- {: data-highlight="prisma-client"} -->

Sets the generator and the client output path. See: [Generators](https://www.prisma.io/docs/orm/v7/prisma-schema/overview/generators)

### Scalar types

| Type | Use |
| --- | --- |
| `String` | Text |
| `Int` | 32-bit integer |
| `BigInt` | 64-bit integer |
| `Float` | Floating point |
| `Decimal` | Exact decimal |
| --- | --- |
| `Boolean` | True or false |
| `DateTime` | Timestamp |
| `Json` | JSON value |
| `Bytes` | Raw bytes |
<!-- {: .-headers} -->

Native types such as `@db.VarChar(255)` refine a scalar. See: [Scalar fields](https://www.prisma.io/docs/orm/v7/prisma-schema/data-model/models#scalar-fields)

### Attributes

| Attribute | Meaning |
| --- | --- |
| `@id` | Primary key |
| `@unique` | Unique value |
| `@default(...)` | Default value |
| `@updatedAt` | Timestamp on update |
| `@map("...")` | Column name |
| `@@index([...])` | Database index |
| `@@unique([...])` | Composite unique |
<!-- {: .-headers} -->

`@@` attributes apply to a model, `@` to a field. See: [Prisma schema reference](https://www.prisma.io/docs/orm/v7/reference/prisma-schema-reference)

### Relations

```prisma
model User {
  posts Post[]
}

model Post {
  author   User @relation(fields: [authorId], references: [id])
  authorId Int
}
```
<!-- {: data-highlight="@relation"} -->

The child stores the foreign key in `authorId`. See: [Relations](https://www.prisma.io/docs/orm/v7/prisma-schema/data-model/relations)

### Enums

```prisma
enum Role {
  USER
  ADMIN
}
```
<!-- {: data-highlight="enum Role"} -->

Use an enum field as `role Role @default(USER)`. See: [Enums](https://www.prisma.io/docs/orm/v7/prisma-schema/data-model/models#enums)

## Queries

### Create

```ts
const user = await prisma.user.create({
  data: { email: 'alice@prisma.io' }
})
```
<!-- {: data-highlight=".create("} -->

Required fields come from the schema. See: [CRUD](https://www.prisma.io/docs/orm/v7/prisma-client/queries/crud)

### Read

#### All rows

```ts
const users = await prisma.user.findMany()
```
<!-- {: data-highlight=".findMany("} -->

#### By unique field

```ts
const user = await prisma.user.findUnique({
  where: { email: 'alice@prisma.io' }
})
```
<!-- {: data-highlight=".findUnique("} -->

`findUnique()` needs an `@id` or `@unique` field. See: [CRUD](https://www.prisma.io/docs/orm/v7/prisma-client/queries/crud)

### Filter and sort

```ts
const posts = await prisma.post.findMany({
  where: { published: true },
  orderBy: { createdAt: 'desc' }
})
```
<!-- {: data-highlight="where:; orderBy:"} -->

Operators include `contains`, `in`, `gt`, `OR`, and `NOT`. See: [Filtering and sorting](https://www.prisma.io/docs/orm/v7/prisma-client/queries/filtering-and-sorting)

### Include relations

```ts
const users = await prisma.user.findMany({
  include: { posts: true }
})
```
<!-- {: data-highlight="include:"} -->

Use `select` instead to return only named fields. See: [Select fields](https://www.prisma.io/docs/orm/v7/prisma-client/queries/select-fields)

### Update and delete

#### Update

```ts
await prisma.user.update({
  where: { id: 1 },
  data: { name: 'Alice' }
})
```
<!-- {: data-highlight=".update("} -->

#### Delete

```ts
await prisma.user.delete({ where: { id: 1 } })
```
<!-- {: data-highlight=".delete("} -->

`updateMany()` and `deleteMany()` return a count. See: [CRUD](https://www.prisma.io/docs/orm/v7/prisma-client/queries/crud)

### Nested writes

```ts
await prisma.user.create({
  data: {
    email: 'alice@prisma.io',
    posts: {
      create: { title: 'Hello' }
    }
  }
})
```
<!-- {: data-highlight="posts:"} -->

Nested writes run in one transaction. See: [Relation queries](https://www.prisma.io/docs/orm/v7/prisma-client/queries/relation-queries)

## Also see

- [SQL cheatsheet](./sql)
- [TypeScript cheatsheet](./typescript)

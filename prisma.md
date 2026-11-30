---
title: Prisma
seo_title: Prisma cheatsheet — migrations, schema, queries
subtitle: Type-safe database ORM
description: "Prisma ORM 7 reference: run `npx prisma@prev init`, `migrate dev`, `db push` and `generate`; then query with typed `prisma.user.findMany()`."
category: Databases
logo: { src: /assets/logos/prisma.svg, mono: true }
created_at: 2026-11-30
updated: 2026-11-30
tier: t2
last_verified_at: 2026-11-30
last_verified_with: "Prisma ORM 7.10.1."
fragments:
  - "prisma@prev init"
  - "migrate dev"
  - "migrate deploy"
  - "db push"
  - "db pull"
  - "db seed"
  - "prisma@prev"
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
  [Prisma ORM 7](https://www.prisma.io/docs/orm/v7) is a type-safe ORM for Node.js and TypeScript. This sheet covers the CLI, schema, migrations, and Prisma Client queries.
links:
  - title: Prisma ORM 7 docs
    url: https://www.prisma.io/docs/orm/v7
  - title: CLI reference
    url: https://www.prisma.io/docs/cli/v7
  - title: Prisma schema reference
    url: https://www.prisma.io/docs/orm/v7/reference/prisma-schema-reference
  - title: Prisma Client API
    url: https://www.prisma.io/docs/orm/v7/reference/prisma-client-reference
---

## Setup

### Initialize

```bash
# dev tools (dotenv loads .env)
npm install -D prisma@prev dotenv
```

```bash
# runtime packages
npm install @prisma/client@7 @prisma/adapter-pg@7 pg
```

```bash
# scaffold schema and config
npx prisma@prev init --datasource-provider postgresql
```
<!-- {: data-highlight="npx prisma@prev init"} -->

Creates `prisma/schema.prisma` and `prisma.config.ts`. `@prev` points to 7.10.1; `latest` is the 8 RC. See: [prisma init](https://www.prisma.io/docs/cli/v7/init)

### Configure the connection

```ts
import 'dotenv/config'
import { defineConfig, env } from 'prisma/config'

export default defineConfig({
  schema: 'prisma/schema.prisma',
  datasource: { url: env('DATABASE_URL') }
})
```
<!-- {: data-highlight="env('DATABASE_URL')"} -->

The config reads `.env` through dotenv; in v7 the URL lives here, not in the schema. See: [prisma.config.ts](https://www.prisma.io/docs/orm/v7/prisma-client/setup-and-configuration/databases-connections)

### Generate the client

```bash
npx prisma@prev generate
```
<!-- {: data-highlight="npx prisma@prev generate"} -->

Run it after schema changes; v7 does not generate automatically. See: [prisma generate](https://www.prisma.io/docs/cli/v7/generate)

### Connect the client

```ts
import { PrismaClient } from './generated/prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL
})

const prisma = new PrismaClient({ adapter })
```
<!-- {: data-highlight="new PrismaClient"} -->

Requires ESM (`"type": "module"`) and a driver adapter. See: [Database connections](https://www.prisma.io/docs/orm/v7/prisma-client/setup-and-configuration/databases-connections)

## Migrations

### Create and apply

```bash
npx prisma@prev migrate dev --name add_email
```
<!-- {: data-highlight="migrate dev"} -->

For development only. Writes SQL from schema changes and applies it. See: [prisma migrate dev](https://www.prisma.io/docs/cli/v7/migrate/dev)

### Create without applying

```bash
npx prisma@prev migrate dev --create-only
```
<!-- {: data-highlight="--create-only"} -->

Review the SQL, then run `migrate dev` to apply it. See: [prisma migrate dev](https://www.prisma.io/docs/cli/v7/migrate/dev)

### Deploy

```bash
npx prisma@prev migrate deploy
```
<!-- {: data-highlight="migrate deploy"} -->

For staging and production. Skips drift checks and database resets. See: [prisma migrate deploy](https://www.prisma.io/docs/cli/v7/migrate/deploy)

### Check status

```bash
npx prisma@prev migrate status
```
<!-- {: data-highlight="migrate status"} -->

Lists applied and pending migrations. See: [migrate status](https://www.prisma.io/docs/cli/v7/migrate/status)

### Mark a migration applied

#### Applied

```bash
npx prisma@prev migrate resolve --applied 20260101_init
```
<!-- {: data-highlight="--applied"} -->

#### Rolled back

```bash
npx prisma@prev migrate resolve --rolled-back 20260101_init
```
<!-- {: data-highlight="--rolled-back"} -->

Records a manual fix. See: [migrate resolve](https://www.prisma.io/docs/cli/v7/migrate/resolve)


### Reset

```bash
npx prisma@prev migrate reset
```
<!-- {: data-highlight="migrate reset"} -->

Drops all data and replays every migration; development only. See: [prisma migrate reset](https://www.prisma.io/docs/cli/v7/migrate/reset)

## Database commands
<!-- {: .-three-column} -->

### Push the schema

```bash
npx prisma@prev db push
```
<!-- {: data-highlight="db push"} -->

Syncs the schema without migration files. See: [prisma db push](https://www.prisma.io/docs/cli/v7/db/push)

### Introspect

```bash
npx prisma@prev db pull
```
<!-- {: data-highlight="db pull"} -->

Adds models from the database; commit manual edits first. See: [prisma db pull](https://www.prisma.io/docs/cli/v7/db/pull)

### Seed

```bash
npx prisma@prev db seed
```
<!-- {: data-highlight="db seed"} -->

Runs the seed command from `prisma.config.ts`. See: [Seeding](https://www.prisma.io/docs/orm/v7/prisma-migrate/workflows/seeding)

### Raw SQL

```bash
npx prisma@prev db execute \
  --file ./script.sql
```
<!-- {: data-highlight="db execute"} -->

Runs a SQL file against the configured database. See: [prisma db execute](https://www.prisma.io/docs/cli/v7/db/execute)

## Schema

### Model

```graphql
model User {
  id        Int      @id @default(autoincrement())
  createdAt DateTime @default(now())
  email     String   @unique
  name      String?
  posts     Post[]
}
```
<!-- {: data-highlight="model User"} -->

A model maps to a table; fields map to columns. See: [Models](https://www.prisma.io/docs/orm/v7/prisma-schema/data-model/models)

### Generator

```graphql
generator client {
  provider = "prisma-client"
  output   = "../generated/prisma"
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

```graphql
model User {
  id        Int      @id @default(autoincrement())
  createdAt DateTime @default(now())
  posts     Post[]
}

model Post {
  id        Int      @id @default(autoincrement())
  createdAt DateTime @default(now())
  published Boolean  @default(false)
  title     String
  author    User     @relation(fields: [authorId], references: [id])
  authorId  Int
}
```
<!-- {: data-highlight="@relation"} -->

The child stores the foreign key in `authorId`. See: [Relations](https://www.prisma.io/docs/orm/v7/prisma-schema/data-model/relations)

### Enums

```graphql
enum Role {
  USER
  ADMIN
}
```
<!-- {: data-highlight="enum Role"} -->

Use an enum field as `role Role @default(USER)`. See: [Enums](https://www.prisma.io/docs/orm/v7/prisma-schema/data-model/models#defining-enums)

## Queries

### Create

```ts
const user = await prisma.user.create({
  data: { email: 'alice@prisma.io' }
})
```
<!-- {: data-highlight=".create("} -->

`data` must include every field without `?` or a default. See: [CRUD](https://www.prisma.io/docs/orm/v7/prisma-client/queries/crud)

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

#### Companion recipes

- [Create a Prisma migration](./prisma-migrate-dev)
- [Deploy Prisma migrations](./prisma-migrate-deploy)
- [Reset a Prisma database](./prisma-migrate-reset)
- [Push a Prisma schema](./prisma-db-push)
- [Introspect a database](./prisma-db-pull)
- [Seed a Prisma database](./prisma-db-seed)
- [Generate Prisma Client](./prisma-generate)
- [Define a Prisma relation](./prisma-relations)
- [Include Prisma relations](./prisma-include)
<!-- {: .-also-see} -->

#### Related sheets

- [SQL cheatsheet](./sql)
- [TypeScript cheatsheet](./typescript)

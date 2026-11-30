---
title: How to define a Prisma relation
subtitle: Model linked data
link_title: Prisma define relation
category: Databases
layout: snippet
parent: /prisma
description: "Define a one-to-many relation with `posts Post[]` and `author User @relation(fields: [authorId], references: [id])`; give each model an `@id`."
created_at: 2026-11-30
updated: 2026-11-30
last_verified_with: "Prisma ORM 7.10.1."
links:
  - title: Relations
    url: https://www.prisma.io/docs/orm/v7/prisma-schema/data-model/relations
---

## Relations
<!-- {: .-snippets} -->

### One to many
<!-- {: .-snippet} -->

```graphql
model User {
  id    Int    @id @default(autoincrement())
  posts Post[]
}

model Post {
  id       Int  @id @default(autoincrement())
  author   User @relation(
    fields: [authorId], references: [id]
  )
  authorId Int
}
```
<!-- {: data-highlight="@relation"} -->

**Links two models.** The child stores the foreign key; the parent holds a list. See [Relations](https://www.prisma.io/docs/orm/v7/prisma-schema/data-model/relations).

### One to one
<!-- {: .-snippet} -->

```graphql
model User {
  id Int @id @default(autoincrement())
  profile Profile?
}

model Profile {
  id     Int  @id @default(autoincrement())
  user   User @relation(
    fields: [userId], references: [id]
  )
  userId Int  @unique
}
```
<!-- {: data-highlight="@unique"} -->

**Uses a unique key.** The `@unique` field on `Profile` enforces one row per user. See [One-to-one relations](https://www.prisma.io/docs/orm/v7/prisma-schema/data-model/relations/one-to-one-relations).

### Many to many
<!-- {: .-snippet} -->

```graphql
model Post {
  id         Int @id @default(autoincrement())
  categories Category[]
}

model Category {
  id    Int  @id @default(autoincrement())
  posts Post[]
}
```
<!-- {: data-highlight="Category[]; Post[]"} -->

**Uses a join table.** Prisma manages it implicitly when both models have a single `@id`. See [Many-to-many relations](https://www.prisma.io/docs/orm/v7/prisma-schema/data-model/relations/many-to-many-relations).

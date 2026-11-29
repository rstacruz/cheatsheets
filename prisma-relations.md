---
title: How to define a Prisma relation
subtitle: Model linked data
link_title: Prisma define relation
category: Databases
layout: snippet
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

```prisma
model User {
  posts Post[]
}

model Post {
  author User @relation(
    fields: [authorId], references: [id]
  )
  authorId Int
}
```
<!-- {: data-highlight="@relation"} -->

**Links two models.** The child stores the foreign key; the parent holds a list. See [Relations](https://www.prisma.io/docs/orm/v7/prisma-schema/data-model/relations).

### One to one
<!-- {: .-snippet} -->

```prisma
model User {
  profile Profile?
}

model Profile {
  user User @relation(
    fields: [userId], references: [id]
  )
  userId Int @unique
}
```
<!-- {: data-highlight="Profile?"} -->

**Uses a unique key.** The `@unique` field on `Profile` enforces one row per user. See [One-to-one relations](https://www.prisma.io/docs/orm/v7/prisma-schema/data-model/relations/one-to-one-relations).

### Many to many
<!-- {: .-snippet} -->

```prisma
model Post {
  categories Category[]
}

model Category {
  posts Post[]
}
```
<!-- {: data-highlight="Category[]"} -->

**Uses a join table.** Prisma manages it implicitly when both models have a single `@id`. See [Many-to-many relations](https://www.prisma.io/docs/orm/v7/prisma-schema/data-model/relations/many-to-many-relations).

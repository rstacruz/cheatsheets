---
title: How to upsert in MongoDB
link_title: Upsert in MongoDB
subtitle: Insert or update documents
logo: { src: /assets/logos/mongodb.svg }
category: Databases
layout: snippet
parent: /mongodb
description: 'Pass `upsert: true` to `updateOne()` to insert when nothing matches, or use `replaceOne()` to replace the whole document.'
last_verified_with: "MongoDB 9.0.8, mongosh 2.6.0."
created_at: 2026-12-03
updated: 2026-12-03
links:
  - title: MongoDB cheatsheet
    url: ./mongodb
  - title: Upsert
    url: https://www.mongodb.com/docs/manual/reference/method/db.collection.updateOne/
---

## Upserting documents
<!-- {: .-snippets} -->

### Insert when nothing matches
<!-- {: .-snippet} -->

```js
db.users.updateOne(
  { email: 'cy@example.com' },
  { $set: { name: 'Cy' } },
  { upsert: true }
)
```
<!-- {: data-highlight="upsert: true"} -->

**Inserts when nothing matches.** The filter's equality fields are copied into the new document. See [updateOne](https://www.mongodb.com/docs/manual/reference/method/db.collection.updateOne/).

### Add fields only on insert
<!-- {: .-snippet} -->

```js
db.users.updateOne(
  { email: 'cy@example.com' },
  { $set: { name: 'Cy' },
    $setOnInsert: { createdAt: new Date() } },
  { upsert: true }
)
```
<!-- {: data-highlight="$setOnInsert"} -->

**Applies only on insert.** `$setOnInsert` applies only when a document is created. See [$setOnInsert](https://www.mongodb.com/docs/manual/reference/operator/update/setOnInsert/).

### Replace the whole document
<!-- {: .-snippet} -->

```js
db.items.replaceOne(
  { sku: 'A3' },
  { sku: 'A3', qty: 1 },
  { upsert: true }
)
```
<!-- {: data-highlight="replaceOne"} -->

**Replaces the whole document.** Fields absent from the replacement are dropped. See [replaceOne](https://www.mongodb.com/docs/manual/reference/method/db.collection.replaceOne/).

### Check which path ran
<!-- {: .-snippet} -->

```js
const result = db.users.updateOne(
  { email: 'cy@example.com' },
  { $set: { name: 'Cy' } },
  { upsert: true }
)
print(result.upsertedCount)
```
<!-- {: data-highlight="upsertedCount"} -->

**Reports which path ran.** `matchedCount` reports the opposite case. See [UpdateResult](https://www.mongodb.com/docs/manual/reference/method/db.collection.updateOne/).

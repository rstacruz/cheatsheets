---
title: How to update documents in MongoDB
link_title: Update MongoDB documents
subtitle: Change fields atomically
logo: { src: /assets/logos/mongodb.svg }
category: Databases
layout: snippet
parent: /mongodb
description: 'Use `db.users.updateOne(filter, { $set: ... })` to change fields, or `updateMany()` to change every matching document.'
last_verified_with: "MongoDB 9.0.8, mongosh 2.6.0."
created_at: 2026-12-03
updated: 2026-12-03
links:
  - title: MongoDB cheatsheet
    url: ./mongodb
  - title: db.collection.updateOne()
    url: https://www.mongodb.com/docs/manual/reference/method/db.collection.updateOne/
---

## Updating documents
<!-- {: .-snippets} -->

### Set fields on one document
<!-- {: .-snippet} -->

```js
db.users.updateOne(
  { email: 'ada@example.com' },
  { $set: { age: 37, 'address.city': 'Rome' } }
)
```
<!-- {: data-highlight="$set"} -->

**Changes named fields only.** Dot notation updates a nested field without replacing the document. See [$set](https://www.mongodb.com/docs/manual/reference/operator/update/set/).

### Set fields on every match
<!-- {: .-snippet} -->

```js
db.users.updateMany(
  { status: 'inactive' },
  { $set: { status: 'archived' } }
)
```
<!-- {: data-highlight="updateMany"} -->

**Updates all matching documents.** Check `modifiedCount` before assuming anything changed. See [updateMany](https://www.mongodb.com/docs/manual/reference/method/db.collection.updatemany/).

### Increment a counter
<!-- {: .-snippet} -->

```js
db.products.updateOne(
  { sku: 'A1' },
  { $inc: { stock: -1 } }
)
```
<!-- {: data-highlight="$inc"} -->

**Adds to a numeric field.** `$inc` is atomic, so concurrent calls do not lose updates. See [$inc](https://www.mongodb.com/docs/manual/reference/operator/update/inc/).

### Return the updated document
<!-- {: .-snippet} -->

```js
db.users.findOneAndUpdate(
  { email: 'ada@example.com' },
  { $inc: { score: 1 } },
  { returnDocument: 'after' }
)
```
<!-- {: data-highlight="returnDocument"} -->

**Returns the updated document.** Omit the option to get the previous version. See [findOneAndUpdate](https://www.mongodb.com/docs/manual/reference/method/db.collection.findOneAndUpdate/).

### Remove a field
<!-- {: .-snippet} -->

```js
db.users.updateOne(
  { name: 'Ada' },
  { $unset: { tempField: '' } }
)
```
<!-- {: data-highlight="$unset"} -->

**Removes the field.** The value passed to `$unset` is ignored. See [$unset](https://www.mongodb.com/docs/manual/reference/operator/update/unset/).

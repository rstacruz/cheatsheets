---
title: How to find documents in MongoDB
link_title: Find MongoDB documents
subtitle: Filter, project, and sort
logo: { src: /assets/logos/mongodb.svg }
category: Databases
layout: snippet
parent: /mongodb
description: 'Run `db.users.find({ status: "active" })` to match documents; add a projection argument to select fields.'
last_verified_with: "MongoDB 9.0.8, mongosh 2.6.0."
created_at: 2026-12-03
updated: 2026-12-03
links:
  - title: MongoDB cheatsheet
    url: ./mongodb
  - title: db.collection.find()
    url: https://www.mongodb.com/docs/manual/reference/method/db.collection.find/
---

## Finding documents
<!-- {: .-snippets} -->

### Find all documents
<!-- {: .-snippet} -->

```js
db.users.find()
```
<!-- {: data-highlight=".find("} -->

**Returns a cursor.** mongosh prints the first 20 matches; scripts can call `toArray()`. See [find](https://www.mongodb.com/docs/manual/reference/method/db.collection.find/).

### Filter by field
<!-- {: .-snippet} -->

```js
db.users.find({
  status: 'active',
  age: { $gte: 18 }
})
```
<!-- {: data-highlight="$gte"} -->

**Matches listed fields with AND.** Operators such as `$gte` compare values on one field. See [find](https://www.mongodb.com/docs/manual/reference/method/db.collection.find/).

### Select fields
<!-- {: .-snippet} -->

```js
db.users.find(
  { age: { $gte: 18 } },
  { name: 1, _id: 0 }
)
```
<!-- {: data-highlight="_id: 0"} -->

**Keeps only named fields.** `_id` is included unless explicitly excluded. See [projection](https://www.mongodb.com/docs/manual/reference/operator/projection/).

### Sort and limit
<!-- {: .-snippet} -->

```js
db.users.find()
  .sort({ age: -1 })
  .limit(10)
```
<!-- {: data-highlight=".sort(; .limit("} -->

**Orders before limiting.** Use `-1` for descending and `1` for ascending. See [cursor.sort](https://www.mongodb.com/docs/manual/reference/method/cursor.sort/).

### Count matches
<!-- {: .-snippet} -->

```js
db.users.countDocuments({
  status: 'active'
})
```
<!-- {: data-highlight="countDocuments"} -->

**Counts matching documents.** It scans documents, unlike the estimated collection count. See [countDocuments](https://www.mongodb.com/docs/manual/reference/method/db.collection.countDocuments/).

---
title: How to query arrays in MongoDB
link_title: Query MongoDB arrays
subtitle: Match elements and lengths
logo: { src: /assets/logos/mongodb.svg }
category: Databases
layout: snippet
parent: /mongodb
description: 'Use `db.posts.find({ tags: "mongodb" })` to match an array element; use `$elemMatch` to group conditions on one element.'
last_verified_with: "MongoDB 9.0.8, mongosh 2.6.0."
created_at: 2026-12-03
updated: 2026-12-03
links:
  - title: MongoDB cheatsheet
    url: ./mongodb
  - title: Query arrays
    url: https://www.mongodb.com/docs/manual/tutorial/query-arrays/
---

## Querying arrays
<!-- {: .-snippets} -->

### Match an element
<!-- {: .-snippet} -->

```js
db.posts.find({
  tags: 'mongodb'
})
```
<!-- {: data-highlight="tags: 'mongodb'"} -->

**Matches any array element.** A scalar filter also matches when the field holds that value directly. See [query arrays](https://www.mongodb.com/docs/manual/tutorial/query-arrays/).

### Match several values
<!-- {: .-snippet} -->

```js
db.posts.find({
  tags: { $all: ['mongodb', 'database'] }
})
```
<!-- {: data-highlight="$all"} -->

**Requires every listed value.** Order does not matter, and the array may hold more. See [$all](https://www.mongodb.com/docs/manual/reference/operator/query/all/).

### Match nested objects
<!-- {: .-snippet} -->

```js
db.posts.find({
  comments: {
    $elemMatch: {
      name: 'Ada', score: { $gt: 5 }
    }
  }
})
```
<!-- {: data-highlight="$elemMatch"} -->

**Groups conditions on one element.** Without it, different elements could match. See [$elemMatch](https://www.mongodb.com/docs/manual/reference/operator/query/elemMatch/).

### Check the length
<!-- {: .-snippet} -->

```js
db.posts.find({ tags: { $size: 2 } })
db.posts.find({
  $expr: { $gt: [{ $size: '$tags' }, 2] }
})
```
<!-- {: data-highlight="$size"} -->

**Matches an exact count.** Use `$expr` with `$size` for a range comparison. See [$size](https://www.mongodb.com/docs/manual/reference/operator/query/size/).

### Query a nested field
<!-- {: .-snippet} -->

```js
db.orders.find({
  'items.product': 'laptop'
})
```
<!-- {: data-highlight="items.product"} -->

**Reaches into array objects.** Dot notation matches any element with that field. See [dot notation](https://www.mongodb.com/docs/manual/core/document/#dot-notation).

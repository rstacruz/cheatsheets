---
title: How to join collections in MongoDB
link_title: Join MongoDB collections
subtitle: Use $lookup and $unwind
logo: { src: /assets/logos/mongodb.svg }
category: Databases
layout: snippet
parent: /mongodb
description: 'Use `$lookup` with `localField` and `foreignField` to join collections; add `$unwind` to emit one document per match.'
last_verified_with: "MongoDB 9.0.8, mongosh 2.6.0."
created_at: 2026-12-03
updated: 2026-12-03
links:
  - title: MongoDB cheatsheet
    url: ./mongodb
  - title: $lookup
    url: https://www.mongodb.com/docs/manual/reference/operator/aggregation/lookup/
---

## Joining collections
<!-- {: .-snippets} -->

### Join two collections
<!-- {: .-snippet} -->

```js
db.posts.aggregate([{ $lookup: {
  from: 'authors',
  localField: 'authorId',
  foreignField: '_id',
  as: 'author'
} }])
```
<!-- {: data-highlight="$lookup"} -->

**Adds an array of matches.** An empty array means no match was found. See [$lookup](https://www.mongodb.com/docs/manual/reference/operator/aggregation/lookup/).

### Flatten the joined array
<!-- {: .-snippet} -->

```js
db.posts.aggregate([
  { $lookup: {
    from: 'authors', localField: 'authorId',
    foreignField: '_id', as: 'author'
  } },
  { $unwind: '$author' }
])
```
<!-- {: data-highlight="$unwind"} -->

**Emits one document per match.** Posts without a match are dropped. See [$unwind](https://www.mongodb.com/docs/manual/reference/operator/aggregation/unwind/).

### Filter the joined documents
<!-- {: .-snippet} -->

```js
db.items.aggregate([{ $lookup: {
  from: 'authors',
  let: { id: '$_id' },
  pipeline: [{ $match: { $expr: { $and: [
    { $eq: ['$_id', '$$id'] },
    { $eq: ['$active', true] }
  ] } } }],
  as: 'authors'
} }])
```
<!-- {: data-highlight="pipeline"} -->

**Applies conditions inside the join.** `let` exposes a field from the input document to `$expr`. See [$lookup](https://www.mongodb.com/docs/manual/reference/operator/aggregation/lookup/).

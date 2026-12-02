---
title: How to group and sum documents in MongoDB
link_title: Group and sum in MongoDB
subtitle: Aggregate pipeline basics
logo: { src: /assets/logos/mongodb.svg }
category: Databases
layout: snippet
parent: /mongodb
description: 'Run `db.orders.aggregate([{ $group: ... }])` to group and sum documents; put `$match` first to filter before grouping.'
last_verified_with: "MongoDB 9.0.8, mongosh 2.6.0."
created_at: 2026-12-03
updated: 2026-12-03
links:
  - title: MongoDB cheatsheet
    url: ./mongodb
  - title: Aggregation pipeline
    url: https://www.mongodb.com/docs/manual/core/aggregation-pipeline/
---

## Aggregating documents
<!-- {: .-snippets} -->

### Group and sum
<!-- {: .-snippet} -->

```js
db.orders.aggregate([{ $group: {
  _id: '$customerId',
  total: { $sum: '$amount' },
  count: { $sum: 1 }
} }])
```
<!-- {: data-highlight="$group; $sum"} -->

**Adds values within each group.** `$sum: 1` counts the documents in a group. See [$group](https://www.mongodb.com/docs/manual/reference/operator/aggregation/group/).

### Filter before grouping
<!-- {: .-snippet} -->

```js
db.orders.aggregate([
  { $match: { status: 'complete' } },
  { $group: {
    _id: '$customerId',
    total: { $sum: '$amount' }
  } }
])
```
<!-- {: data-highlight="$match"} -->

**Filters before grouping.** Stages run in array order, so `$match` trims input early. See [$match](https://www.mongodb.com/docs/manual/reference/operator/aggregation/match/).

### Compute a field
<!-- {: .-snippet} -->

```js
db.users.aggregate([{ $project: {
  name: 1,
  label: {
    $cond: [
      { $gte: ['$score', 5] }, 'high', 'low'
    ]
  },
  tagCount: { $size: '$tags' }
} }])
```
<!-- {: data-highlight="$cond"} -->

**Adds computed fields to results.** `$cond` works as if/else and `$size` counts array items. See [$project](https://www.mongodb.com/docs/manual/reference/operator/aggregation/project/).

### Count the grouped results
<!-- {: .-snippet} -->

```js
db.orders.aggregate([
  { $group: { _id: '$customerId' } },
  { $count: 'customers' }
])
```
<!-- {: data-highlight="$count"} -->

**Counts the groups.** `$count` is shorthand for a `$group` plus `$project`. See [$count](https://www.mongodb.com/docs/manual/reference/operator/aggregation/count/).

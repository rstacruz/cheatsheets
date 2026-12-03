---
title: How to search text in MongoDB
link_title: Search text in MongoDB
subtitle: Use text indexes and $text
logo: { src: /assets/logos/mongodb.svg }
category: Databases
layout: snippet
parent: /mongodb
description: 'Create a text index, then run `db.articles.find({ $text: { $search: "mongodb" } })` to search indexed text fields.'
last_verified_with: "MongoDB 9.0.8, mongosh 2.6.0."
created_at: 2026-12-03
updated: 2026-12-03
links:
  - title: MongoDB cheatsheet
    url: ./mongodb
  - title: $text
    url: https://www.mongodb.com/docs/manual/reference/operator/query/text/
---

## Text search
<!-- {: .-snippets} -->

### Index the searchable fields
<!-- {: .-snippet} -->

```js
db.articles.createIndex({
  title: 'text',
  body: 'text'
})
```
<!-- {: data-highlight="'text'"} -->

**Enables `$text` queries.** A collection allows only one text index. See [text indexes](https://www.mongodb.com/docs/manual/core/index-text/).

### Search for terms
<!-- {: .-snippet} -->

```js
db.articles.find({
  $text: { $search: 'mongodb indexing' }
})
```
<!-- {: data-highlight="$search"} -->

**Matches documents containing either term.** Searches use the indexed text fields. See [$text](https://www.mongodb.com/docs/manual/reference/operator/query/text/).

### Search a phrase or exclude a term
<!-- {: .-snippet} -->

```js
db.articles.find({
  $text: { $search: '"exact phrase"' }
})
db.articles.find({
  $text: { $search: 'mongodb -sql' }
})
```
<!-- {: data-highlight="exact phrase; -sql"} -->

**Quotes require a phrase.** A leading `-` excludes documents containing that term. See [$text](https://www.mongodb.com/docs/manual/reference/operator/query/text/).

### Sort by relevance
<!-- {: .-snippet} -->

```js
db.articles.find(
  { $text: { $search: 'indexing' } },
  { score: { $meta: 'textScore' } }
).sort({ score: { $meta: 'textScore' } })
```
<!-- {: data-highlight="$meta"} -->

**Ranks stronger matches first.** `$meta` exposes the text score for projection and sorting. See [$meta](https://www.mongodb.com/docs/manual/reference/operator/aggregation/meta/).

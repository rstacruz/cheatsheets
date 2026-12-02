---
title: How to expire documents in MongoDB
link_title: Expire MongoDB documents
subtitle: Use a TTL index
logo: { src: /assets/logos/mongodb.svg }
category: Databases
layout: snippet
parent: /mongodb
description: 'Create `db.sessions.createIndex({ createdAt: 1 }, { expireAfterSeconds: 3600 })` to delete documents one hour after `createdAt`.'
last_verified_with: "MongoDB 9.0.8, mongosh 2.6.0."
created_at: 2026-12-03
updated: 2026-12-03
links:
  - title: MongoDB cheatsheet
    url: ./mongodb
  - title: TTL indexes
    url: https://www.mongodb.com/docs/manual/core/index-ttl/
---

## Expiring documents
<!-- {: .-snippets} -->

### Add a TTL index
<!-- {: .-snippet} -->

```js
db.sessions.createIndex(
  { createdAt: 1 },
  { expireAfterSeconds: 3600 }
)
```
<!-- {: data-highlight="expireAfterSeconds"} -->

**Deletes documents after one hour.** The field must hold a date or an array of dates. See [TTL indexes](https://www.mongodb.com/docs/manual/core/index-ttl/).

### Check the index
<!-- {: .-snippet} -->

```js
db.sessions.getIndexes().find(
  index => index.expireAfterSeconds !== undefined
)
```
<!-- {: data-highlight="getIndexes"} -->

**Shows the configured delay.** The background task runs about every 60 seconds. See [TTL indexes](https://www.mongodb.com/docs/manual/core/index-ttl/).

### Expire only some documents
<!-- {: .-snippet} -->

```js
db.sessions.createIndex(
  { expiresAt: 1 },
  { expireAfterSeconds: 0,
    partialFilterExpression: {
      kind: 'session'
    } }
)
```
<!-- {: data-highlight="partialFilterExpression"} -->

**Limits expiry to matching documents.** The document expires when the date in `expiresAt` has passed. See [partial indexes](https://www.mongodb.com/docs/manual/core/index-partial/).

### Change the delay
<!-- {: .-snippet} -->

```js
db.runCommand({
  collMod: 'sessions',
  index: { keyPattern: { createdAt: 1 },
    expireAfterSeconds: 120 }
})
```
<!-- {: data-highlight="collMod"} -->

**Updates the existing TTL index.** `collMod` avoids dropping and rebuilding it. See [collMod](https://www.mongodb.com/docs/manual/reference/command/collMod/).

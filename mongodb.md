---
title: MongoDB
subtitle: Document database and query shell
logo: { src: /assets/logos/mongodb.svg }
category: Databases
created_at: 2026-12-03
updated: 2026-12-03
last_verified_at: 2026-12-03
last_verified_with: "MongoDB 9.0.8, mongosh 2.6.0, Docker 29.9.3."
tier: t2
fragments:
  - "mongosh"
  - "db.users.find"
  - "insertOne"
  - "$set:"
  - "$gte"
  - "$elemMatch"
  - "aggregate(["
  - "$group"
  - "$lookup"
  - "$unwind"
  - "createIndex"
  - "expireAfterSecon"
  - "explain("
  - "COLLSCAN"
  - "$jsonSchema"
  - "deleteMany"
  - "countDocuments"
  - "$$ROOT"
keywords:
  - MongoDB cheatsheet
  - mongosh commands
  - MongoDB aggregation
  - MongoDB indexes
intro: |
  [MongoDB](https://www.mongodb.com/docs/manual/) stores JSON-like documents in collections. This reference covers mongosh queries, updates, pipelines, indexes, and validation.
links:
  - title: MongoDB manual
    url: https://www.mongodb.com/docs/manual/
  - title: mongosh reference
    url: https://www.mongodb.com/docs/mongodb-shell/reference/methods/
  - title: Aggregation pipeline
    url: https://www.mongodb.com/docs/manual/core/aggregation-pipeline/
---

## Get started

### Start a local server

```bash
docker run --name mongo -d -p 27017:27017 \
  -v mongo-data:/data/db \
  mongodb/mongodb-community-server:9.0-ubi9-slim
```
<!-- {: data-highlight="docker run"} -->

The named volume keeps data after the container is removed.

See: [MongoDB Community image](https://hub.docker.com/r/mongodb/mongodb-community-server)

### Connect with mongosh

```bash
mongosh
mongosh "mongodb://localhost:27017/app"

use app
show collections
```
<!-- {: data-highlight="mongosh"} -->

A URI selects the database at connect time; `use` switches it in a shell.

See: [mongosh](https://www.mongodb.com/docs/mongodb-shell/)

### Insert documents

```js
db.users.insertOne({ name: 'Ada', age: 36 })
db.users.insertMany([
  { name: 'Bob', age: 29 },
  { name: 'Cy', age: 41 }
])
```
<!-- {: data-highlight="insertOne; insertMany"} -->

MongoDB adds `_id` when omitted; `insertMany` returns one ID per document.

See: [insertOne](https://www.mongodb.com/docs/manual/reference/method/db.collection.insertOne/), [insertMany](https://www.mongodb.com/docs/manual/reference/method/db.collection.insertMany/)

### Find documents

```js
db.users.find()
db.users.findOne({ name: 'Ada' })
db.users.find({ age: { $gte: 30 } })
```
<!-- {: data-highlight="find("} -->

`find()` returns a cursor; `findOne()` returns the first match.

See: [find](https://www.mongodb.com/docs/manual/reference/method/db.collection.find/)

## Filter documents
<!-- {: .-three-column} -->

### Predicate reference
<!-- {: .-full-width} -->

| Predicate | Meaning |
| --- | --- |
| `$ne` | Not equal to a value |
| `$gt` | Greater than a value |
| `$gte` | Greater than or equal |
| `$lt` | Less than a value |
| `$lte` | Less than or equal |
| `$in` | Matches any listed value |
| `$nin` | Matches no listed value |
| --- | --- |
| `$and` | All conditions match |
| `$or` | Any condition matches |
| `$nor` | No condition matches |
| `$not` | Inverts an expression |
| --- | --- |
| `$exists` | Field is present or absent |
| `$type` | Field has a BSON type |
| `$all` | Array holds every listed value |
| `$elemMatch` | One element meets all tests |
| `$size` | Array has an exact length |
| `$regex` | Value matches a regex |
| `$expr` | Compares fields with expressions |

<!-- {: .-headers} -->

`find()` filters take these predicates; bare `field: value` means equality.

See: [query operators](https://www.mongodb.com/docs/manual/reference/operator/query/)

### Compare values

```js
db.users.find({ status: 'active' })
db.users.find({
  age: { $gte: 18, $lt: 65 }
})
db.users.find({
  role: { $in: ['admin'] }
})
```
<!-- {: data-highlight="$gte; $in"} -->

Bare `field: value` means equality; operators can share one field.

See: [query operators](https://www.mongodb.com/docs/manual/reference/operator/query/)

### Combine conditions

```js
db.users.find({
  status: 'active',
  age: { $gte: 18 }
})
db.users.find({
  $or: [{ status: 'vip' }, { age: 18 }]
})
```
<!-- {: data-highlight="$or"} -->

Listed fields combine with AND; `$or` takes an array of conditions.

See: [$or](https://www.mongodb.com/docs/manual/reference/operator/query/or/)

### Match arrays

```js
db.posts.find({ tags: 'mongodb' })
db.posts.find({
  tags: { $all: ['mongodb', 'db'] }
})
db.posts.find({
  comments: {
    $elemMatch: { score: { $gt: 5 } }
  }
})
```
<!-- {: data-highlight="$elemMatch"} -->

A plain value matches any element; `$elemMatch` groups tests on one element.

See: [$elemMatch](https://www.mongodb.com/docs/manual/reference/operator/query/elemMatch/)

### Check fields

```js
db.users.find({
  email: { $exists: true }
})
db.users.find({ age: { $type: 'int' } })
```
<!-- {: data-highlight="$exists; $type"} -->

Presence and BSON type checks filter on the field itself.

See: [$exists](https://www.mongodb.com/docs/manual/reference/operator/query/exists/)

### Search text

```js
db.articles.createIndex({ title: 'text' })
db.articles.find({
  $text: { $search: '"exact phrase"' }
})
db.articles.find({
  $text: { $search: 'mongodb -sql' }
})
```
<!-- {: data-highlight="$text"} -->

A text index is required, and a collection allows only one.

See: [$text](https://www.mongodb.com/docs/manual/reference/operator/query/text/)

## Shape results
<!-- {: .-three-column} -->

### Project fields

```js
db.users.find(
  { age: { $gte: 18 } },
  { name: 1, email: 1, _id: 0 }
)
```
<!-- {: data-highlight="name: 1, email: 1"} -->

Inclusion keeps named fields; `_id` stays unless excluded.

See: [projection](https://www.mongodb.com/docs/manual/reference/operator/projection/)

### Sort and limit

```js
db.users.find()
  .sort({ age: -1 })
  .limit(10)
db.users.find()
  .sort({ age: 1 })
  .skip(20)
  .limit(10)
```
<!-- {: data-highlight=".sort(; .limit("} -->

Pair `skip` with a sort for stable pages of results.

See: [cursor.sort](https://www.mongodb.com/docs/manual/reference/method/cursor.sort/)

### Count and distinct

```js
db.users.countDocuments({
  status: 'active'
})
db.users.distinct('address.city')
```
<!-- {: data-highlight="countDocuments; distinct"} -->

`distinct` returns unique values of a field across matches.

See: [countDocuments](https://www.mongodb.com/docs/manual/reference/method/db.collection.countDocuments/)

## Change documents

### Update fields

```js
db.users.updateOne(
  { email: 'ada@example.com' },
  { $set: { age: 37, 'address.city': 'Rome' } }
)
db.users.updateMany(
  { status: 'inactive' },
  { $set: { status: 'archived' } }
)
```
<!-- {: data-highlight="$set"} -->

Dot notation reaches nested fields; `updateMany` updates every match.

See: [updateOne](https://www.mongodb.com/docs/manual/reference/method/db.collection.updateOne/)

### Increment and multiply values

```js
db.products.updateOne(
  { sku: 'A1' },
  { $inc: { stock: -1 }, $mul: { price: 1.1 } }
)
```
<!-- {: data-highlight="$inc; $mul"} -->

`$inc` is atomic; `$mul` scales a numeric field.

See: [$inc](https://www.mongodb.com/docs/manual/reference/operator/update/inc/)

### Update arrays

```js
db.users.updateOne({ name: 'Ada' },
  { $push: { tags: 'ops' } })
db.users.updateOne({ name: 'Ada' },
  { $addToSet: { tags: 'admin' } })
db.users.updateOne({ name: 'Ada' },
  { $pull: { tags: 'ops' } })
```
<!-- {: data-highlight="$push; $addToSet; $pull"} -->

`$addToSet` skips duplicates; `$pull` removes every matching element.

See: [$push](https://www.mongodb.com/docs/manual/reference/operator/update/push/)

### Upsert a document

```js
db.users.updateOne(
  { email: 'cy@example.com' },
  { $set: { name: 'Cy' },
    $setOnInsert: { createdAt: new Date() } },
  { upsert: true }
)
```
<!-- {: data-highlight="upsert: true"} -->

Upsert inserts when nothing matches; `$setOnInsert` runs only then.

See: [updateOne](https://www.mongodb.com/docs/manual/reference/method/db.collection.updateOne/)

### Delete documents

```js
db.users.deleteOne({ email: 'ada@example.com' })
db.users.deleteMany({ status: 'archived' })
db.users.deleteMany({})
```
<!-- {: data-highlight="deleteMany"} -->

An empty filter deletes every document; deletes cannot be undone.

See: [deleteMany](https://www.mongodb.com/docs/manual/reference/method/db.collection.deleteMany/)

## Aggregate

### Build a pipeline

```js
db.orders.aggregate([
  { $match: { status: 'complete' } },
  { $group: {
    _id: '$customerId',
    total: { $sum: '$amount' }
  } },
  { $sort: { total: -1 } },
  { $limit: 10 }
])
```
<!-- {: data-highlight="$match"} -->

Stages run in order; filter early to reduce documents for later stages.

See: [aggregation pipeline](https://www.mongodb.com/docs/manual/core/aggregation-pipeline/)

### Accumulate values

```js
db.sales.aggregate([{ $group: {
  _id: '$category',
  count: { $sum: 1 },
  average: { $avg: '$amount' },
  items: { $push: '$item' }
} }])
```
<!-- {: data-highlight="$group"} -->

`$sum: 1` counts documents; accumulators collect values within `$group`.

See: [$group](https://www.mongodb.com/docs/manual/reference/operator/aggregation/group/)

### Reshape documents

```js
db.users.aggregate([{ $project: {
  name: 1,
  label: {
    $cond: [{ $gte: ['$score', 5] }, 'high', 'low']
  },
  tagCount: { $size: '$tags' }
} }])
```
<!-- {: data-highlight="$cond"} -->

`$project` keeps named fields and adds computed ones.

See: [$project](https://www.mongodb.com/docs/manual/reference/operator/aggregation/project/)

### Join collections

```js
db.posts.aggregate([
  { $lookup: {
    from: 'authors', localField: 'authorId',
    foreignField: '_id', as: 'author'
  } },
  { $unwind: '$author' }
])
```
<!-- {: data-highlight="$lookup; $unwind"} -->

`$lookup` adds an array of matches; `$unwind` emits a document for each.

See: [$lookup](https://www.mongodb.com/docs/manual/reference/operator/aggregation/lookup/)

### Use expression variables

```js
db.orders.aggregate([{ $project: {
  customer: '$$ROOT.customerId',
  doubled: { $multiply: ['$amount', 2] }
} }])
```
<!-- {: data-highlight="$$ROOT"} -->

`$$ROOT` is the whole document; `$name` reads a field from it.

See: [aggregation variables](https://www.mongodb.com/docs/manual/reference/aggregation-variables/)

## Indexes and performance

### Create indexes

#### Single field

```js
db.users.createIndex({ email: 1 })
```
<!-- {: data-highlight="createIndex"} -->

#### Unique constraint

```js
db.accounts.createIndex({ email: 1 }, { unique: true })
```
<!-- {: data-highlight="createIndex"} -->

#### Compound

```js
db.orders.createIndex({ customerId: 1, createdAt: -1 })
```
<!-- {: data-highlight="createIndex"} -->

#### Text

```js
db.pages.createIndex({ title: 'text', body: 'text' })
```
<!-- {: data-highlight="createIndex"} -->

`1` sorts ascending, `-1` descending; compound index order matters.

See: [createIndex](https://www.mongodb.com/docs/manual/reference/method/db.collection.createIndex/)

### Inspect indexes

```js
db.users.getIndexes()
db.users.totalIndexSize()
```
<!-- {: data-highlight="getIndexes"} -->

Every collection has an `_id` index; extra indexes slow down writes.

See: [getIndexes](https://www.mongodb.com/docs/manual/reference/method/db.collection.getIndexes/)

### Explain a query

```js
db.users.find({ email: 'ada@example.com' })
  .limit(1)
  .explain('executionStats')
  .queryPlanner.winningPlan
```
<!-- {: data-highlight="explain("} -->

#### Output

```text
{
  isCached: false,
  stage: 'EXPRESS_IXSCAN',
  keyPattern: { email: 1 },
  indexName: 'email_1'
}
```

`indexName` names the chosen index; `COLLSCAN` means no index was used.

See: [Explain slow queries](https://www.mongodb.com/docs/manual/tutorial/explain-slow-queries/)

### Force an index

```js
db.users.find({ email: 'ada@example.com' })
  .hint({ email: 1 })
```
<!-- {: data-highlight=".hint("} -->

Use `hint()` to test an index, not as a permanent fix.

See: [cursor.hint](https://www.mongodb.com/docs/manual/reference/method/cursor.hint/)

### Expire documents

```js
db.sessions.createIndex(
  { createdAt: 1 }, { expireAfterSeconds: 3600 }
)
```
<!-- {: data-highlight="expireAfterSeconds"} -->

TTL deletion runs in the background, so removal is not immediate.

See: [TTL indexes](https://www.mongodb.com/docs/manual/core/index-ttl/)

## Schema and design

### Validate documents

```js
db.createCollection('users', {
  validator: { $jsonSchema: {
    bsonType: 'object',
    required: ['email'],
    properties: {
      email: { bsonType: 'string' }
    }
  } }
})
```
<!-- {: data-highlight="$jsonSchema"} -->

New and updated documents must pass the validator.

See: [schema validation](https://www.mongodb.com/docs/manual/core/schema-validation/)

### Change validation

```js
db.runCommand({
  collMod: 'users',
  validator: { $jsonSchema: {
    bsonType: 'object',
    required: ['email', 'name']
  } }
})
```
<!-- {: data-highlight="collMod"} -->

`collMod` replaces the rules on an existing collection.

See: [collMod](https://www.mongodb.com/docs/manual/reference/command/collMod/)

### Embed or reference

| Pattern | Use when |
| --- | --- |
| **Embed** | Child reads with the parent and stays small |
| **Reference** | Child is large or shared across parents |
| **Bucket** | Events arrive over time without a bound |

Avoid arrays that grow without limit; bucket time-series data instead.

See: [data modeling](https://www.mongodb.com/docs/manual/core/data-modeling-introduction/)

---
title: How to check if a MongoDB query uses an index
link_title: Check MongoDB index usage
subtitle: Read explain output
logo: { src: /assets/logos/mongodb.svg }
category: Databases
layout: snippet
parent: /mongodb
description: 'Run `db.users.find(filter).explain("executionStats")` to see the winning plan and how many documents a query examined.'
last_verified_with: "MongoDB 9.0.8, mongosh 2.6.0."
created_at: 2026-12-03
updated: 2026-12-03
links:
  - title: MongoDB cheatsheet
    url: ./mongodb
  - title: Explain slow queries
    url: https://www.mongodb.com/docs/manual/tutorial/explain-slow-queries/
---

## Checking query plans
<!-- {: .-snippets} -->

### Read the winning plan
<!-- {: .-snippet} -->

```js
db.users.find({ email: 'ada@example.com' })
  .limit(1)
  .explain('executionStats')
  .queryPlanner.winningPlan
```
<!-- {: data-highlight="winningPlan"} -->

#### Output

```text
{
  isCached: false,
  stage: 'EXPRESS_IXSCAN',
  keyPattern: { email: 1 },
  indexName: 'email_1'
}
```

**Names the chosen index.** `indexName` shows which index the planner picked. See [explain results](https://www.mongodb.com/docs/manual/reference/explain-results/).

### Compare documents examined
<!-- {: .-snippet} -->

```js
const stats = db.users.find({
  email: 'ada@example.com'
})
  .explain('executionStats').executionStats
print('docsExamined', stats.totalDocsExamined,
  'nReturned', stats.nReturned)
```
<!-- {: data-highlight="totalDocsExamined"} -->

#### Output

```text
docsExamined 1 nReturned 1
```

**Compares examined with returned.** A wide gap means the query scans too much. See [explain slow queries](https://www.mongodb.com/docs/manual/tutorial/explain-slow-queries/).

### Spot a collection scan
<!-- {: .-snippet} -->

```js
db.users.find({ age: { $gte: 30 } })
  .explain().queryPlanner.winningPlan.stage
```
<!-- {: data-highlight="winningPlan.stage"} -->

#### Output

```text
COLLSCAN
```

**Means no index was used.** Add an index on the filtered field. See [query optimization](https://www.mongodb.com/docs/manual/core/query-optimization/).

### Force an index
<!-- {: .-snippet} -->

```js
db.users.find({ email: 'ada@example.com' })
  .hint({ email: 1 })
  .explain().queryPlanner.winningPlan
  .inputStage.indexName
```
<!-- {: data-highlight=".hint("} -->

#### Output

```text
email_1
```

**Overrides the planner.** Use `hint()` to compare plans, not as a default. See [cursor.hint](https://www.mongodb.com/docs/manual/reference/method/cursor.hint/).

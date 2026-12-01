---
title: How to use transactions in Drizzle
subtitle: Commit or roll back writes
link_title: Drizzle transactions
category: Databases
layout: snippet
parent: /drizzle
description: "Run `db.transaction(async (tx) => { ... })` to commit writes together, or call `tx.rollback()` to discard them all."
created_at: 2026-12-02
updated: 2026-12-02
last_verified_with: "Drizzle ORM 0.45.4."
links:
  - title: Transactions
    url: https://orm.drizzle.team/docs/transactions
---

## Transactions
<!-- {: .-snippets} -->

### Commit together
<!-- {: .-snippet} -->

```ts
await db.transaction(async (tx) => {
  await tx.insert(users).values({
    name: 'Lin', email: 'lin@example.com'
  })
})
```
<!-- {: data-highlight="db.transaction("} -->

**Commits on return.** Every write uses one connection until the callback resolves. See [Transactions](https://orm.drizzle.team/docs/transactions).

### Roll back
<!-- {: .-snippet} -->

```ts
await db.transaction(async (tx) => {
  await tx.insert(users).values({
    name: 'Temp', email: 'temp@example.com'
  })
  tx.rollback()
})
```
<!-- {: data-highlight="tx.rollback("} -->

**Discards all writes.** `tx.rollback()` throws `TransactionRollbackError`; nothing is committed. See [Transactions](https://orm.drizzle.team/docs/transactions).

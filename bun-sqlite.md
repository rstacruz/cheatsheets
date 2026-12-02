---
title: How to query SQLite with Bun
link_title: Query SQLite with Bun
subtitle: Built-in SQLite driver
description: 'Use `new Database(":memory:")` to open an in-memory SQLite database in Bun, then run prepared statements and wrap writes in transactions.'
layout: snippet
parent: /bun
category: Node.js
logo: { src: /assets/logos/bun.svg }
created_at: 2026-12-03
updated: 2026-12-03
last_verified_at: 2026-12-03
last_verified_with: "Bun 1.4.5."
links:
  - title: SQLite
    url: https://bun.com/docs/runtime/sqlite
  - title: Bun cheatsheet
    url: /bun
---

## Query SQLite
<!-- {: .-snippets} -->

### Open and query
<!-- {: .-snippet} -->

```ts
import { Database } from "bun:sqlite";

const db = new Database(":memory:");
const query = db.query(
  "SELECT 'Hello world' AS message"
);

console.log(JSON.stringify(query.get()));
// {"message":"Hello world"}
```
<!-- {: data-highlight="new Database("} -->

**Opens an in-memory database.** `db.query()` prepares and caches the statement; `.get()` returns the first row. See [Database](https://bun.com/docs/runtime/sqlite#database).

### Bind parameters
<!-- {: .-snippet} -->

```ts
import { Database } from "bun:sqlite";

const db = new Database(":memory:");
db.run("CREATE TABLE cats (name TEXT UNIQUE)");

const insert = db.prepare(
  "INSERT INTO cats (name) VALUES ($name)"
);
insert.run({ $name: "Keanu" });
insert.run({ $name: "Salem" });

const byName = db.prepare(
  "SELECT name FROM cats WHERE name = $name"
);
const rows = byName.all({ $name: "Keanu" });
console.log(JSON.stringify(rows));
// [{"name":"Keanu"}]
```
<!-- {: data-highlight="$name"} -->

**Binds named values.** `db.prepare()` compiles a statement you can reuse with different parameters. See [binding values](https://bun.com/docs/runtime/sqlite#binding-values).

### Wrap writes in a transaction
<!-- {: .-snippet} -->

```ts
import { Database } from "bun:sqlite";

const db = new Database(":memory:");
db.run("CREATE TABLE cats (name TEXT UNIQUE)");
const insert = db.prepare(
  "INSERT INTO cats (name) VALUES ($name)"
);
const addCats = db.transaction(cats => {
  for (const cat of cats) insert.run(cat);
});

addCats([
  { $name: "Keanu" },
  { $name: "Salem" },
]);

try {
  addCats([{ $name: "Keanu" }]);
} catch (error) {
  console.log(error.message);
}

const count = db.query(
  "SELECT count(*) AS n FROM cats"
);
console.log(count.get().n);
// UNIQUE constraint failed: cats.name
// 2
```
<!-- {: data-highlight="db.transaction("} -->

**Commits or rolls back.** A thrown error undoes every write in the transaction; the two inserted rows remain. See [transactions](https://bun.com/docs/runtime/sqlite#transactions).

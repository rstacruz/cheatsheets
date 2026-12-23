---
title: How to query SQLite from Blood
link_title: Query SQLite in Blood
subtitle: SQL rows in tests
logo: { src: /assets/logos/blood.svg }
category: C-like
layout: snippet
parent: /blood
description: "Add `sql` and `sql.sqlite`, derive `sql.Row` on a struct, and run `sql.query_as<Order>` inside a test that provides `sql.sqlite.Memory`."
last_verified_with: "Blood 0.0.19."
created_at: 2026-12-23
updated: 2026-12-23
links:
  - title: SQL package
    url: https://github.com/anomalyco/blood/blob/dev/pkg/sql/README.md
  - title: Packages guide
    url: https://github.com/anomalyco/blood/blob/dev/docs/guide/packages.md
---

## Query SQLite in a test
<!-- {: .-snippets} -->

### Add the packages
<!-- {: .-snippet} -->

```sh
blood pkg add sql --caps Clock
blood pkg add sql.sqlite \
  --caps Clock,Fs,Stdio
blood pkg lock
```
<!-- {: data-highlight="blood pkg add sql; blood pkg add sql.sqlite"} -->

**Wires the database packages.** The first `sql.sqlite` add prints a `Grant` line to paste into `package.blood`; add it, rerun, then lock. See [Packages guide](https://github.com/anomalyco/blood/blob/dev/docs/guide/packages.md).

### Query rows
<!-- {: .-snippet} -->

```blood
@derive(sql.Row)
pub struct Order { c: str, n: i64 }

test "orders over 100" {
    provide {
        std.sys.Clock.Live,
        sql.sqlite.Memory,
    } {
        sql.exec_script(
            "CREATE TABLE o(c TEXT, n INT)")?
        let _ = sql.exec(
            "INSERT INTO o VALUES(?, ?), (?, ?)",
            [sql.text("Acme"), sql.int(45),
             sql.text("Beacon"), sql.int(180)],
        )?
        let rows = sql.query_as<Order>(
            "SELECT c, n FROM o WHERE n>?",
            [sql.int(100)],
        )?
        assert rows.len() == 1
        assert rows[0].c == "Beacon"
    }
}
```
<!-- {: data-highlight="sql.query_as<Order>"} -->

**Decodes rows into structs.** `@derive(sql.Row)` maps columns by field name; `sql.sqlite.Memory` gives a fresh database per `provide`. See [SQL package](https://github.com/anomalyco/blood/blob/dev/pkg/sql/README.md).

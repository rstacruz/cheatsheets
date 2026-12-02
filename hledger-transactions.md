---
title: How to list hledger transactions
link_title: List hledger transactions
subtitle: One line per transaction
category: Plain-text accounting
layout: snippet
parent: /hledger
description: "Run `hledger tx` to print each transaction on one line, then add a query like `hledger tx desc:coffee` to narrow the list."
last_verified_with: "hledger 2.0."
created_at: 2026-12-03
updated: 2026-12-03
last_verified_at: 2026-12-03
links:
  - title: transactions command
    url: https://hledger.org/2.0/hledger.html#transactions
  - title: hledger cheatsheet
    url: /hledger
---

## Listing
<!-- {: .-snippets} -->

### One line each
<!-- {: .-snippet} -->

```sh
hledger tx
```
<!-- {: data-highlight="hledger tx"} -->

#### Output

```text
2025-01-01 * opening balances
2025-01-10 * gift received
2025-01-12 farmers market
2025-02-14 coffee with Ana
```

**Prints a compact overview.** `tx` shows the date, status, code, description, and same-line comment, like `git log --oneline`. See [transactions](https://hledger.org/2.0/hledger.html#transactions).

### Filter transactions
<!-- {: .-snippet} -->

```sh
hledger tx desc:coffee
```
<!-- {: data-highlight="desc:coffee"} -->

#### Output

```text
2025-02-14 coffee with Ana
```

**Accepts normal queries.** Pass any query after `tx`; `--match` finds the closest recent description. See [queries](https://hledger.org/2.0/hledger.html#queries).

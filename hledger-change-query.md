---
title: How to filter hledger report rows by totals
link_title: Filter hledger totals
subtitle: "Use change: and balance:"
category: Plain-text accounting
layout: snippet
parent: /hledger
description: "Use `change:'>100'` or `balance:'<0'` to filter report rows after amounts are summed, unlike `amt:`, which tests each posting."
last_verified_with: "hledger 2.0."
created_at: 2026-12-03
updated: 2026-12-03
last_verified_at: 2026-12-03
links:
  - title: Balance and change queries
    url: https://hledger.org/2.0/hledger.html#balance-and-change-queries
  - title: hledger cheatsheet
    url: /hledger
---

## Filtering
<!-- {: .-snippets} -->

### Filter by change
<!-- {: .-snippet} -->

```sh
hledger bal -N expenses change:'>10'
```
<!-- {: data-highlight="change:'>10'"} -->

#### Output

```text
              $19.50  expenses:food
```

**Tests summed rows.** `change:` checks the row's total change; `amt:` compares each posting before summing. See [Balance and change queries](https://hledger.org/2.0/hledger.html#balance-and-change-queries).

### Filter by balance
<!-- {: .-snippet} -->

```sh
hledger bal -N liabilities balance:'<0'
```
<!-- {: data-highlight="balance:'<0'"} -->

#### Output

```text
             $-50.00  liabilities:creditcard
```

**Tests end balances.** `balance:` checks the balance at the end of the row's period. See [Balance and change queries](https://hledger.org/2.0/hledger.html#balance-and-change-queries).

### Filter register periods
<!-- {: .-snippet} -->

```sh
hledger reg -M expenses change:'>10'
```
<!-- {: data-highlight="hledger reg -M"} -->

**Works across reports.** Use these terms with `bal`, `reg -M`, and `areg`, where they test each report line rather than each posting. See [Balance and change queries](https://hledger.org/2.0/hledger.html#balance-and-change-queries).

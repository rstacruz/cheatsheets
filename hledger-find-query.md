---
title: How to search every field in hledger
link_title: Search hledger fields
subtitle: "Match any value with ::"
category: Plain-text accounting
layout: snippet
parent: /hledger
description: "Use `::TEXT` to match account names, amounts, descriptions, codes, comments, and tags; `::2025-02` also matches transactions from that month."
last_verified_with: "hledger 2.0."
created_at: 2026-12-03
updated: 2026-12-03
last_verified_at: 2026-12-03
links:
  - title: "find: query"
    url: https://hledger.org/2.0/hledger.html#find-query
  - title: hledger cheatsheet
    url: /hledger
---

## Searching
<!-- {: .-snippets} -->

### Match any field
<!-- {: .-snippet} -->

```sh
hledger tx '::coffee'
```
<!-- {: data-highlight="::coffee"} -->

#### Output

```text
2025-02-14 coffee with Ana
```

**Searches the whole entry.** `::` checks account names, amounts, comments, descriptions, codes, and tag names or values. See [find: query](https://hledger.org/2.0/hledger.html#find-query).

### Match a date
<!-- {: .-snippet} -->

```sh
hledger tx '::2025-02'
```
<!-- {: data-highlight="::2025-02"} -->

#### Output

```text
2025-02-14 coffee with Ana
```

**Accepts period expressions.** A `::` term that parses as a period also matches the date, without setting the report period. See [find: query](https://hledger.org/2.0/hledger.html#find-query).

### Combine terms
<!-- {: .-snippet} -->

```sh
hledger tx '::coffee ::2025'
```
<!-- {: data-highlight="::coffee ::2025"} -->

**Requires every term.** Multiple `::` terms are ANDed; use a regexp such as `::'coffee|tea'` for alternatives. See [find: query](https://hledger.org/2.0/hledger.html#find-query).

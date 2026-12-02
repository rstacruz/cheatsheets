---
title: How to unify commodity symbols in hledger
link_title: hledger commodity aliases
subtitle: Unify $ and USD
category: Plain-text accounting
layout: snippet
parent: /hledger
description: "Declare `commodity USD 1.00  ; alias: $` so `$5` and `5 USD` balance and combine; `print -x` and `-X USD` show the canonical symbol."
last_verified_with: "hledger 2.0."
created_at: 2026-12-03
updated: 2026-12-03
last_verified_at: 2026-12-03
links:
  - title: Commodity aliases
    url: https://hledger.org/2.0/hledger.html#commodity-aliases
  - title: hledger cheatsheet
    url: /hledger
---

## Aliasing
<!-- {: .-snippets} -->

### Declare an alias
<!-- {: .-snippet} -->

```
commodity USD 1.00  ; alias: $

2026-03-01 salary
  assets:bank        $1000
  income:salary    -1000 USD
```
<!-- {: data-highlight="alias: $"} -->

**Combines the symbols.** `$` and `USD` now balance in one transaction and combine in reports. See [Commodity aliases](https://hledger.org/2.0/hledger.html#commodity-aliases).

### Report in canonical units
<!-- {: .-snippet} -->

```sh
hledger bal -N assets -X USD
```
<!-- {: data-highlight="-X USD"} -->

#### Output

```text
         USD 1000.00  assets:bank
```

**Converts on output.** `-X` values amounts in the declared symbol; `print -x` converts the entries themselves. See [Commodity aliases](https://hledger.org/2.0/hledger.html#commodity-aliases).

### Scale the units
<!-- {: .-snippet} -->

```
commodity 1.00 hrs  ; alias: 60 min

2026-03-02 consulting
  assets:bank        120 min
  income:consulting  -2 hrs
```
<!-- {: data-highlight="alias: 60 min"} -->

**Converts quantities too.** `60 min` is one `hr`, so `-X min` reports `120.00 min`; use `-X M` for scaled currency units. See [Commodity aliases](https://hledger.org/2.0/hledger.html#commodity-aliases).

---
title: How to shorten hledger account names
link_title: Alias hledger accounts
subtitle: Short names in the journal
category: Plain-text accounting
layout: snippet
parent: /hledger
description: "Declare `account assets:bank:checking  ; alias: checking` and post to `checking`; hledger rewrites it and reports the full account name."
last_verified_with: "hledger 2.0."
created_at: 2026-12-03
updated: 2026-12-03
last_verified_at: 2026-12-03
links:
  - title: Account aliases
    url: https://hledger.org/2.0/hledger.html#account-aliases
  - title: hledger cheatsheet
    url: /hledger
---

## Aliasing
<!-- {: .-snippets} -->

### Declare an alias
<!-- {: .-snippet} -->

```
account assets:bank:checking  ; alias: checking

2026-03-01 salary
  assets:bank:checking      $1000
  income:salary

2026-03-02 rent
  expenses:rent               $700
  checking
```
<!-- {: data-highlight="alias: checking"} -->

**Shortens data entry.** `checking` is rewritten to `assets:bank:checking` when the journal is read. See [Account aliases](https://hledger.org/2.0/hledger.html#account-aliases).

### List aliases
<!-- {: .-snippet} -->

```sh
hledger accounts --show-aliases
```
<!-- {: data-highlight="--show-aliases"} -->

#### Output

```text
assets:bank:checking    ; alias: checking
expenses:rent
income:salary
```

**Shows declared aliases.** Pass an alias after the flag to find its account. See [Account aliases](https://hledger.org/2.0/hledger.html#account-aliases).

### Report with the alias
<!-- {: .-snippet} -->

```sh
hledger bal -N checking
```

#### Output

```text
                 $300  assets:bank:checking
```
<!-- {: data-highlight="checking"} -->

**Reports the full name.** Reports, queries, and `print` show the full account name; subaccounts are rewritten too. See [Account aliases](https://hledger.org/2.0/hledger.html#account-aliases).

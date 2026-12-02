---
title: How to import CSV transactions into hledger
link_title: Import CSV into hledger
subtitle: Rules file and dry run
category: Plain-text accounting
layout: snippet
parent: /hledger
description: "Create `bank.csv.rules` to map the date, description, and amount fields, then run `hledger import bank.csv --dry-run` before importing."
last_verified_with: "hledger 2.0."
created_at: 2026-12-03
updated: 2026-12-03
last_verified_at: 2026-12-03
links:
  - title: CSV rules cheatsheet
    url: https://hledger.org/2.0/hledger.html#csv-rules-cheatsheet
  - title: import command
    url: https://hledger.org/2.0/hledger.html#import
  - title: hledger cheatsheet
    url: /hledger
---

## Importing
<!-- {: .-snippets} -->

### Write CSV rules
<!-- {: .-snippet} -->

#### bank.csv.rules

```
skip 1
fields date, description, amount
account1 assets:bank:checking
if Salary
  account2 income:salary
```
<!-- {: data-highlight="account2"} -->

**Maps CSV fields.** `skip` drops the header, `fields` names the columns, and `account1` and `account2` name the postings; `if` rules categorize. See [CSV rules](https://hledger.org/2.0/hledger.html#csv-rules-cheatsheet).

### Preview the import
<!-- {: .-snippet} -->

```sh
hledger -f main.journal \
  import bank.csv --dry-run
```
<!-- {: data-highlight="--dry-run"} -->

**Shows new transactions.** hledger skips rows it has already imported and prints journal entries without writing; run it before the real import. See [import](https://hledger.org/2.0/hledger.html#import).

### Import for real
<!-- {: .-snippet} -->

```sh
hledger -f main.journal import bank.csv
```
<!-- {: data-highlight="hledger -f main.journal import"} -->

**Appends the new rows.** It records the latest imported date, so a later run skips the same rows. See [import](https://hledger.org/2.0/hledger.html#import).

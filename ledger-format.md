---
title: Ledger format
seo_title: Ledger format cheatsheet — journal syntax, assertions
description: Ledger stores double-entry transactions in plain-text journals. Journal syntax, balance assertions, account names, and directives are covered.
subtitle: Plain-text accounting format
logo: { set: icon-park-outline, name: book-open }
category: Plain-text accounting
last_verified_with: "Ledger 3.4.1."
created_at: 2015-12-04
updated: 2026-11-25
tier: t3
intro: |
  [Ledger](https://ledger-cli.org/) stores double-entry transactions in plain-text journals. This sheet covers journal syntax, balance assertions, account names, and directives.
links:
  - title: Journal format
    url: https://ledger-cli.org/doc/ledger3.html#Journal-Format
  - title: Balance assertions
    url: https://ledger-cli.org/doc/ledger3.html#Balance-assertions
  - title: Ledger manual
    url: https://ledger-cli.org/doc/ledger3.html
---

### Example

```
2015/01/01 Pay rent
  Assets:Savings     -$300
  Expenses:Rent
```
<!-- {: data-highlight="Assets:Savings; Expenses:Rent"} -->

See: [Journal format](https://ledger-cli.org/doc/ledger3.html#Journal-Format)

### First line

```
2015/01/01 *       Pay rent       ; tagname:
^          ^       ^
Date       Flag    Description    ^ comment/tag
```
<!-- {: data-highlight="Date; Flag; Description"} -->

See: [Journal format](https://ledger-cli.org/doc/ledger3.html#Journal-Format)

### Balance assertion

```
2015/01/01 Pay rent
  Assets:Savings     -$300 = $1200  ; assert there's $1200 left after
  Expenses:Rent
```
<!-- {: data-highlight="= $1200"} -->

#### Flags

```
* cleared
! pending
```
<!-- {: data-highlight="* cleared; ! pending"} -->

See: [Balance assertions](https://ledger-cli.org/doc/ledger3.html#Balance-assertions)

### Accounts

```
account Expenses:Food
    note This account is all about the chicken!
    alias food
    payee ^(KFC|Popeyes)$
    check commodity == "$"
    assert commodity == "$"
    eval print("Hello!")
    default
```
<!-- {: data-highlight="account Expenses:Food"} -->

These directives matter only with `--strict` or `--pedantic`.

See: [Accounts](https://ledger-cli.org/doc/ledger3.html#accounts)

## Directives

### Defaults

```
D $1,000.00     ; set default commodity

alias Cash = Assets:Cash

Y2015           ; set default year (you can use 01/25 as date after)
```
<!-- {: data-highlight="D $1,000.00; alias Cash; Y2015"} -->

See: [Commodities and currencies](https://ledger-cli.org/doc/ledger3.html#Commodities-and-Currencies)

### Prefix all transactions with an account

```
account Home
include home.journal
end
```
<!-- {: data-highlight="include home.journal"} -->

See: [Journal format](https://ledger-cli.org/doc/ledger3.html#Journal-Format)

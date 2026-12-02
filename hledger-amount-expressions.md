---
title: How to do arithmetic in hledger postings
link_title: hledger posting math
subtitle: Inline math in amounts
category: Plain-text accounting
layout: snippet
parent: /hledger
description: "Write `$50.20 + $16.54` as a posting amount and hledger stores `$66.74`, or use multiplication, division, and parentheses to record the working."
last_verified_with: "hledger 2.0."
created_at: 2026-12-03
updated: 2026-12-03
last_verified_at: 2026-12-03
links:
  - title: Amount expressions
    url: https://hledger.org/2.0/hledger.html#amount-expressions
  - title: hledger cheatsheet
    url: /hledger
---

## Calculating
<!-- {: .-snippets} -->

### Add amounts
<!-- {: .-snippet} -->

#### Journal

```
2026-03-02 groceries, two receipts
  assets:checking
  expenses:food        $50.20 + $16.54
```
<!-- {: data-highlight="$50.20 + $16.54"} -->

#### Result

```sh
hledger bal -N expenses:food
```

#### Output

```text
               $66.74  expenses:food
```

**Sums in the posting.** The result is stored as `$66.74`; `print` shows the result, so record the parts in a comment if you need them. See [Amount expressions](https://hledger.org/2.0/hledger.html#amount-expressions).

### Multiply a bill
<!-- {: .-snippet} -->

```
2026-03-05 laptop, plus 5% sales tax
  liabilities:card
  expenses:equipment      $800.00
  expenses:tax    $800.00 * 0.05
```
<!-- {: data-highlight="$800.00 * 0.05"} -->

**Applies tax inline.** `*` and `/` need a plain number on one side; `$800.00 * 0.05` stores `$40.00`. See [Amount expressions](https://hledger.org/2.0/hledger.html#amount-expressions).

### Split with parentheses
<!-- {: .-snippet} -->

```
2026-03-09 dinner, split three ways
  liabilities:card        $-107.00
  assets:receivable:a   ($92.00 + $15.00) / 3
  assets:receivable:b   ($92.00 + $15.00) / 3
  expenses:food
```
<!-- {: data-highlight="($92.00 + $15.00) / 3"} -->

**Groups before dividing.** Each receivable is `$35.67`; leave the last posting blank so hledger assigns the remainder. See [Amount expressions](https://hledger.org/2.0/hledger.html#amount-expressions).

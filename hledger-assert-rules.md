---
title: How to assert journal rules in hledger
link_title: Assert hledger rules
subtitle: Check rules on every read
category: Plain-text accounting
layout: snippet
parent: /hledger
description: "Add `assert none daily  type:A balance:<0` to fail any report when an asset account goes negative, or test a rule with `hledger check`."
last_verified_with: "hledger 2.0."
created_at: 2026-12-03
updated: 2026-12-03
last_verified_at: 2026-12-03
links:
  - title: assert directive
    url: https://hledger.org/2.0/hledger.html#assert-directive
  - title: hledger cheatsheet
    url: /hledger
---

## Asserting
<!-- {: .-snippets} -->

### Add a rule
<!-- {: .-snippet} -->

```
assert none daily  type:A balance:<0
```
<!-- {: data-highlight="assert none daily"} -->

**Checks on every read.** Any command fails when an asset account goes negative; put two spaces before the query. See [assert directive](https://hledger.org/2.0/hledger.html#assert-directive).

### Try a rule ad hoc
<!-- {: .-snippet} -->

```sh
hledger check \
  'assert none daily  type:A balance:<0'
```
<!-- {: data-highlight="hledger check"} -->

**Tests without editing.** `check` runs the rule across all input files; a failure names the period and the balances. See [assert directive](https://hledger.org/2.0/hledger.html#assert-directive).

### Skip a period
<!-- {: .-snippet} -->

```
assert none daily  type:A balance:<0
  skip 2026-03-04..2026-03-08
```
<!-- {: data-highlight="skip 2026-03-04..2026-03-08"} -->

**Skips known exceptions.** A `skip` line names a date or period whose check should not run, with an optional comment. See [assert directive](https://hledger.org/2.0/hledger.html#assert-directive).

---
title: How to export an hledger journal
link_title: Export hledger journal
subtitle: Round-trip the whole journal
category: Plain-text accounting
layout: snippet
parent: /hledger
description: "Run `hledger print --export` to rewrite a journal with its directives and comments, or add `-O beancount` or `-O ledger` for another format."
last_verified_with: "hledger 2.0."
created_at: 2026-12-03
updated: 2026-12-03
last_verified_at: 2026-12-03
links:
  - title: print export mode
    url: https://hledger.org/2.0/hledger.html#print-export-mode
  - title: hledger cheatsheet
    url: /hledger
---

## Exporting
<!-- {: .-snippets} -->

### Export the journal
<!-- {: .-snippet} -->

```sh
hledger print --export
```
<!-- {: data-highlight="--export"} -->

**Reproduces the whole journal.** It keeps directives, comments, and lot entries, inlines included files, and normalises blank lines; the output reads back as an equivalent journal. See [print export mode](https://hledger.org/2.0/hledger.html#print-export-mode).

### Beancount output
<!-- {: .-snippet} -->

```sh
hledger print --export -O beancount
```
<!-- {: data-highlight="-O beancount"} -->

**Generates Beancount.** It writes the option, commodity, open, and price directives Beancount needs, so the result is a good starting point. See [Beancount output](https://hledger.org/2.0/hledger.html#beancount-output).

### Ledger output
<!-- {: .-snippet} -->

```sh
hledger print --export -O ledger
```
<!-- {: data-highlight="-O ledger"} -->

**Uses Ledger lot syntax.** hledger-only directives are commented out with an explanation. See [Ledger output](https://hledger.org/2.0/hledger.html#ledger-output).

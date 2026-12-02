---
title: How to chart hledger reports
link_title: Chart hledger reports
subtitle: Terminal and SVG charts
category: Plain-text accounting
layout: snippet
parent: /hledger
description: "Run `hledger bal expenses -M --chart` for terminal bars, `--chart=grouped` for account types, or `-o chart.svg` for a graphical chart."
last_verified_with: "hledger 2.0."
created_at: 2026-12-03
updated: 2026-12-03
last_verified_at: 2026-12-03
links:
  - title: Charts
    url: https://hledger.org/charts.html
  - title: hledger cheatsheet
    url: /hledger
---

## Charting
<!-- {: .-snippets} -->

### Terminal chart
<!-- {: .-snippet} -->

```sh
hledger bal expenses -M --chart -w 40
```
<!-- {: data-highlight="--chart"} -->

#### Output

```text
Balance changes in 2025-01-01..2025-02-28:

█ expenses:food

Jan  $13.00  ███████████████████████████
Feb   $6.50  █████████████▌
```

**Draws bars in the terminal.** `--chart` replaces the table with a chart sized to the terminal or `-w`. See [Charts](https://hledger.org/charts.html).

### Grouped bars
<!-- {: .-snippet} -->

```sh
hledger bal assets liabilities \
  -M --chart=grouped
```
<!-- {: data-highlight="--chart=grouped"} -->

**Separates account types.** Accounts are stacked by type and drawn side by side, so assets and liabilities are comparable. See [Charts](https://hledger.org/charts.html#built-in-charts).

### SVG chart
<!-- {: .-snippet} -->

```sh
hledger bal expenses -M \
  --chart -o chart.svg
```
<!-- {: data-highlight="-o chart.svg"} -->

**Writes a graphical image.** SVG and HTML output draw real charts; add `--chart=net` for the total or `--chart=5000` for a fixed scale. See [Charts](https://hledger.org/charts.html).

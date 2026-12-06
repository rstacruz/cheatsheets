---
title: Hledger
subtitle: Ledger-compatible accounting tool
logo: { set: icon-park-outline, name: book }
category: Plain-text accounting
created_at: 2015-12-04
updated: 2026-12-03
tier: t4
last_verified_with: "hledger 2.0."
last_verified_at: 2026-12-03
intro: |
  [hledger](https://hledger.org) is a plain-text double-entry accounting tool. This sheet covers reports, queries, charts, journal rules, and commands.
links:
  - title: hledger
    url: https://hledger.org
  - title: hledger quickstart
    url: https://hledger.org/5-minute-quick-start.html
  - title: What's new in hledger 2
    url: https://hledger.org/whatsnew.html
---

## Reporting

### Standard reports

```
hledger bal {query}
hledger reg {query}
```
<!-- {: data-highlight="hledger bal; hledger reg"} -->

See: [hledger commands](https://hledger.org/2.0/hledger.html#commands)

### Charts

```sh
# terminal bar chart
hledger bal expenses --chart
```
<!-- {: data-highlight="--chart"} -->

```sh
# stacked bars, one per account type
hledger bal assets liabilities -M --chart=grouped
```
<!-- {: data-highlight="--chart=grouped"} -->

```sh
# draw the net total
hledger bal expenses -M --chart=net
```
<!-- {: data-highlight="--chart=net"} -->

```sh
# graphical chart in SVG
hledger bal expenses -M --chart -o chart.svg
```
<!-- {: data-highlight="-o chart.svg"} -->

`--chart` also works with `bs`, `is`, and `holdings`. Add a scale to compare charts, eg `--chart=5000`.

See: [Charts](https://hledger.org/charts.html)

### Examples

```sh
# current balance
hledger bal Assets
hledger balancesheet
```

```sh
# monthly asset and liability balances
hledger bal Assets Liabilities \
  --monthly --tree --historical
```

```sh
# weekly expenses
hledger bal Expenses --weekly --average \
  --tree -b 'last month'
```

Add `--cleared --cost --empty -e tomorrow` to filter by status, convert to cost, keep empty accounts, and drop future dates.

See: [Examples](https://hledger.org/2.0/hledger.html#examples)

## Query

### Queries

```
Assets            # account (regex)
acct:Assets       # same
^Assets           # starting with Assets
acct:^Assets$     # exact account only

amt:2000          # amount (absolute value)
amt:'<200'        # also: <=, >, >=
amt:'<+200'       # signed comparison

desc:REGEX        # description
code:REGEX        # transaction code
tag:REGEX
cur:'\$'

real:             # real postings
real:0            # virtual postings

depth:2           # --depth 2
type:A            # account type
not:...           # eg, not:status:!
```
<!-- {: data-highlight="acct:; amt:; desc:"} -->

Many commands accept queries (`bal`, `reg`, etc).

See: [Queries](https://hledger.org/2.0/hledger.html#queries)

### Find anything

```
::TEXT            # any field, or a date
::coffee ::2026   # all terms must match
```
<!-- {: data-highlight="::TEXT"} -->

`::` matches account names, amounts, comments, descriptions, codes, and tags. A valid period expression also matches the date.

See: [find: query](https://hledger.org/2.0/hledger.html#find-query)

### Filter by totals

```
change:'>100'     # rows whose change exceeds 100
balance:'<0'      # rows whose balance is negative
```
<!-- {: data-highlight="change:'>100'; balance:'<0'"} -->

Unlike `amt:`, these test summed report rows: `change:` the row's change, `balance:` its balance to period end.

See: [Balance and change queries](https://hledger.org/2.0/hledger.html#balance-and-change-queries)

### Status and type

```
real:1           # -R, --real, no virtuals
status:!         #     --pending
status:*         # -C, --cleared
status:          # -U, --unmarked
type:A           # asset accounts
```
<!-- {: data-highlight="status:; real:1; type:A"} -->

See: [status: query](https://hledger.org/2.0/hledger.html#status-query)

### Periods

```
date:2015/01/01
date:2015/01/01-    # -b, --begin
date:-2015/01/01    # -e, --end
date2:PERIODEXPR
```
<!-- {: data-highlight="date:2015/01/01"} -->

#### Period expressions

| Period | Meaning |
| --- | --- |
| `-p 2009/01/01` | One day |
| `-p 2009/01/01 to 2009/12/31` | Date range |
| `-p 2009/01/01to2009/12/31` | Spaces are optional |
| `-p 1/1 to 12/31` | Range in the default year |
| `-p "to 2009"` | Everything before 2009 |
| `-p weekly` | `-W, --weekly` |
| `-p "weekly 2009/01/01 to 2009/12/31"` | Weekly periods in a range |

See: [Period expressions](https://hledger.org/2.0/hledger.html#period-expressions)

### Intervals

| Option | Interval |
| --- | --- |
| `-D, --daily` | Daily |
| `-W, --weekly` | Weekly |
| `-M, --monthly` | Monthly |
| `-Q, --quarterly` | Quarterly |
| `-Y, --yearly` | Yearly |

Works on reports (`bal`, `reg`, etc); `bal` shows multi-column output by default. `-p` accepts the same periods.

See: [Report intervals](https://hledger.org/2.0/hledger.html#report-intervals)

### Smart dates

#### Dates
```
-p 2015/01/01
-p 2015/01
-p 2015
-p january
-p jan
-p 05/25
```
<!-- {: data-highlight="2015/01/01"} -->

#### Relative days
```
-b today
-b yesterday
-e tomorrow
```
<!-- {: data-highlight="today; yesterday; tomorrow"} -->

#### Relative periods
```
-p this week
-p last month
-p this year
```
<!-- {: data-highlight="this week; last month; this year"} -->

These work with `--period`, `--begin` and `--end` (`-p`, `-b`, `-e`).

See: [Smart dates](https://hledger.org/2.0/hledger.html#smart-dates)

## Journal

### Amount expressions

#### Journal
```
2026-03-02 groceries, two receipts
  assets:checking
  expenses:food        $50.20 + $16.54

2026-03-05 laptop, plus 5% sales tax
  liabilities:card
  expenses:equipment      $800.00
  expenses:tax    $800.00 * 0.05
```
<!-- {: data-highlight="$50.20 + $16.54"} -->

#### Command
```sh
hledger bal -N expenses
```

#### Output
```text
             $800.00  expenses:equipment
              $66.74  expenses:food
              $40.00  expenses:tax
```

Use `+ - * /` and parentheses; write the commodity once per side. Only the result is kept, so note the parts in a comment.

See: [Amount expressions](https://hledger.org/2.0/hledger.html#amount-expressions)

### Assert rules

#### Journal
```
assert none daily  type:A balance:<0
assert some  desc:opening
```
<!-- {: data-highlight="assert none daily"} -->

#### Ad hoc
```sh
hledger check 'assert none daily  type:A balance:<0'
```
<!-- {: data-highlight="hledger check"} -->

Put two spaces before the query. Rules are checked whenever the journal is read; a failure names the period and the balances.

See: [assert directive](https://hledger.org/2.0/hledger.html#assert-directive)

### Account aliases

```
account assets:bank:checking  ; alias: checking

2026-03-01 groceries
  expenses:food      $5
  checking
```
<!-- {: data-highlight="alias: checking"} -->

Reports and `print` show the full account name. Subaccounts are rewritten too; list them with `hledger accounts --show-aliases`.

See: [Account aliases](https://hledger.org/2.0/hledger.html#account-aliases)

### Commodity aliases

```
commodity USD 1.00  ; alias: $

2026-03-01 salary
  assets:bank        $1000
  income:salary    -1000 USD
```
<!-- {: data-highlight="alias: $"} -->

Amounts written with an alias are converted when read, so `$` and `USD` combine in reports. `print` shows them as written; `print -x` shows the canonical symbol.

See: [Commodity aliases](https://hledger.org/2.0/hledger.html#commodity-aliases)

### Print and export

```sh
# whole journal, with directives and comments
hledger print --export
```
<!-- {: data-highlight="--export"} -->

```sh
# Beancount or Ledger output
hledger print --export -O beancount
hledger print --export -O ledger
```
<!-- {: data-highlight="-O beancount; -O ledger"} -->

`--export` inlines included files, normalises blank lines, and keeps the journal readable, so it is the mode for reformatting or regenerating a journal.

See: [print export mode](https://hledger.org/2.0/hledger.html#print-export-mode)

## Options

### Display formats

| Option | Description |
| --- | --- |
| `--tree` | Tree mode, not `reg` |
| `--flat` | Flat account list |
| `--depth 2` | Collapse accounts below depth 2 |
| `--drop 1` | Drop top-level accounts |
| --- | --- |
| `-B, --cost` | Show amounts at cost basis |
| `-E, --empty` | Keep `$0` accounts |
| --- | --- |
| `-O html` | Output format |
| `-o report.html` | Output file |
| `--view` | Open in a viewer |

See: [balance report](https://hledger.org/2.0/hledger.html#balance)

### Multi-column mode

#### Row totals

| Option | Description |
| --- | --- |
| `-T, --row-total` | Add a row total |
| `-N, --no-total` | Hide the total row |

#### Balance-only options

| Option | Description |
| --- | --- |
| `--cumulative` | Ending balance per period |
| `-H, --historical` | Like `--cumulative`, from journal start |
| `-A, --average` | Average per period |

Use these with intervals such as `--weekly`.

See: [Multi-period balance report](https://hledger.org/2.0/hledger.html#multi-period-balance-report)

## Commands

### Accounts

```
hledger accounts [--tree]
```
<!-- {: data-highlight="hledger accounts"} -->

See: [accounts](https://hledger.org/2.0/hledger.html#accounts)

### Transactions

```
hledger tx                 # one line per transaction
hledger print              # full journal entries
hledger print --export     # journal with directives
```
<!-- {: data-highlight="hledger tx"} -->

See: [transactions](https://hledger.org/2.0/hledger.html#transactions)

### Reports

```
hledger balancesheet       # bs
hledger incomestatement    # is
hledger cashflow           # cf
hledger holdings           # investment performance
hledger activity           # weekly transaction chart
hledger stats
```

See: [Standard report commands](https://hledger.org/2.0/hledger.html#report-commands)

### Setup

```
hledger init               # starter files
hledger get                # fetch transactions and prices
hledger import             # import new CSV transactions
hledger check              # validate the journal
```
<!-- {: data-highlight="hledger init; hledger get; hledger import"} -->

See: [init](https://hledger.org/2.0/hledger.html#init), [get](https://hledger.org/2.0/hledger.html#get), [import](https://hledger.org/2.0/hledger.html#import), [check](https://hledger.org/2.0/hledger.html#check)

## See also

* <https://hledger.org/2.0/hledger.html>
* <https://hledger.org/5-minute-quick-start.html>
* <http://ledger-cli.org/3.0/doc/ledger3.html>

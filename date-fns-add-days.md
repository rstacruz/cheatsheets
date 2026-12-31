---
title: How to add or subtract days with date-fns
link_title: Add days with date-fns
subtitle: Shift dates by days
category: Date libraries
layout: snippet
parent: /date-fns
description: "Call `addDays(date, 7)` to return a new Date shifted forward; negative amounts move backward without mutating the input."
created_at: 2026-11-29
updated: 2026-12-31
last_verified_at: 2026-12-31
last_verified_with: "date-fns 4.4.0, Node 26.15.1."
links:
  - title: date-fns addDays
    url: https://date-fns.org/docs/addDays
  - title: date-fns addBusinessDays
    url: https://date-fns.org/docs/addBusinessDays
---

## Date math
<!-- {: .-snippets} -->

### Add days
<!-- {: .-snippet} -->

```js
import { addDays, format } from 'date-fns'

const date = new Date(2014, 5, 9, 9, 32)

format(addDays(date, 7), 'yyyy-MM-dd')
// '2014-06-16'
```
<!-- {: data-highlight="addDays("} -->

**Returns a new Date.** Negative amounts move backwards; the input is never changed. See [addDays](https://date-fns.org/docs/addDays).

### Subtract days
<!-- {: .-snippet} -->

```js
import { format, subDays } from 'date-fns'

const date = new Date(2014, 5, 9, 9, 32)

format(subDays(date, 3), 'yyyy-MM-dd')
// '2014-06-06'
```
<!-- {: data-highlight="subDays("} -->

**Moves backwards.** `subDays(d, n)` equals `addDays(d, -n)`. See [subDays](https://date-fns.org/docs/subDays).

### Skip weekends
<!-- {: .-snippet} -->

```js
import {
  addBusinessDays, format
} from 'date-fns'

const friday = new Date(2014, 5, 6)

format(addBusinessDays(friday, 3), 'yyyy-MM-dd')
// '2014-06-11'
```
<!-- {: data-highlight="addBusinessDays("} -->

**Counts weekdays only.** Three business days after Friday is Wednesday. See [addBusinessDays](https://date-fns.org/docs/addBusinessDays).

### Add months
<!-- {: .-snippet} -->

```js
import { addMonths, format } from 'date-fns'

const jan = new Date(2014, 0, 31)

format(addMonths(jan, 1), 'yyyy-MM-dd')
// '2014-02-28'
```
<!-- {: data-highlight="addMonths("} -->

**Clamps to month length.** January 31 becomes the last day of February. See [addMonths](https://date-fns.org/docs/addMonths).

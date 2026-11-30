---
title: How to get the start of a month with date-fns
link_title: Start of a month
subtitle: Snap dates to period boundaries
logo: { set: icon-park-outline, name: calendar-three }
category: Date libraries
layout: snippet
parent: /date-fns
description: "Run `format(startOfMonth(date), 'yyyy-MM-dd')` to snap a date to the first of its month at midnight."
created_at: 2026-11-29
updated: 2026-11-29
last_verified_with: "date-fns 4.4.0, Node 26.13.1."
links:
  - title: date-fns startOfMonth
    url: https://date-fns.org/docs/startOfMonth
  - title: date-fns endOfMonth
    url: https://date-fns.org/docs/endOfMonth
---

## Period boundaries
<!-- {: .-snippets} -->

### First day of the month
<!-- {: .-snippet} -->

```js
import { format, startOfMonth } from 'date-fns'

const date = new Date('2014-06-09T09:32:00Z')

format(startOfMonth(date), 'yyyy-MM-dd')
// '2014-06-01'
```
<!-- {: data-highlight="startOfMonth("} -->

**Resets time to midnight.** The result is a new `Date` for the first of that month. See [startOfMonth](https://date-fns.org/docs/startOfMonth).

### Last day of the month
<!-- {: .-snippet} -->

```js
import { endOfMonth, format } from 'date-fns'

const date = new Date('2014-06-09T09:32:00Z')

format(endOfMonth(date), 'yyyy-MM-dd')
// '2014-06-30'
```
<!-- {: data-highlight="endOfMonth("} -->

**Keeps the final millisecond.** Formatting as a date hides the `23:59:59.999` time. See [endOfMonth](https://date-fns.org/docs/endOfMonth).

### Start and end of a day
<!-- {: .-snippet} -->

```js
import {
  endOfDay, format, startOfDay
} from 'date-fns'

const date = new Date('2014-06-09T09:32:00Z')

format(startOfDay(date), 'HH:mm') // '00:00'
format(endOfDay(date), 'HH:mm:ss.SSS')
// '23:59:59.999'
```
<!-- {: data-highlight="startOfDay(; endOfDay("} -->

**Bounds a day.** Use `startOfDay` as the lower bound and `endOfDay` as the upper. See [startOfDay](https://date-fns.org/docs/startOfDay).

### ISO week versus local week
<!-- {: .-snippet} -->

```js
import {
  format, startOfISOWeek, startOfWeek
} from 'date-fns'

const date = new Date('2014-06-09T09:32:00Z')

format(startOfISOWeek(date), 'yyyy-MM-dd')
// '2014-06-09'

format(startOfWeek(date), 'yyyy-MM-dd')
// '2014-06-08'
```
<!-- {: data-highlight="startOfISOWeek(; startOfWeek("} -->

**ISO weeks start on Monday.** `startOfWeek` uses Sunday unless you pass a different week start. See [startOfISOWeek](https://date-fns.org/docs/startOfISOWeek).

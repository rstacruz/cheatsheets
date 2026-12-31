---
title: How to get days between two dates with date-fns
link_title: Days between dates
subtitle: Count days between dates
category: Date libraries
layout: snippet
parent: /date-fns
description: "Call `differenceInDays(end, start)` to count full 24-hour spans; swapping the arguments flips the sign."
created_at: 2026-11-29
updated: 2026-12-31
last_verified_at: 2026-12-31
last_verified_with: "date-fns 4.4.0, Node 26.15.1."
links:
  - title: date-fns differenceInDays
    url: https://date-fns.org/docs/differenceInDays
  - title: date-fns differenceInCalendarDays
    url: https://date-fns.org/docs/differenceInCalendarDays
---

## Differences
<!-- {: .-snippets} -->

### Full days
<!-- {: .-snippet} -->

```js
import { differenceInDays } from 'date-fns'

const start = new Date(2014, 5, 9)
const end = new Date(2014, 5, 16)

differenceInDays(end, start) // 7
```
<!-- {: data-highlight="differenceInDays("} -->

**Counts 24-hour spans.** Swapping the arguments flips the sign. See [differenceInDays](https://date-fns.org/docs/differenceInDays).

### Across midnight
<!-- {: .-snippet} -->

```js
import {
  differenceInCalendarDays,
  differenceInDays
} from 'date-fns'

const start = new Date(2014, 5, 9, 23)
const end = new Date(2014, 5, 10, 1)

differenceInDays(end, start) // 0
differenceInCalendarDays(end, start) // 1
```
<!-- {: data-highlight="differenceInCalendarDays("} -->

**Counts date labels crossed.** Two hours can be one calendar day apart. See [differenceInCalendarDays](https://date-fns.org/docs/differenceInCalendarDays).

### Weekdays
<!-- {: .-snippet} -->

```js
import {
  differenceInBusinessDays
} from 'date-fns'

differenceInBusinessDays(
  new Date(2014, 5, 16),
  new Date(2014, 5, 9)
)
// 5
```
<!-- {: data-highlight="differenceInBusinessDays("} -->

**Skips Saturdays and Sundays.** A Monday-to-Monday span yields five workdays. See [differenceInBusinessDays](https://date-fns.org/docs/differenceInBusinessDays).

### Smaller units
<!-- {: .-snippet} -->

```js
import { differenceInHours } from 'date-fns'

differenceInHours(
  new Date('2014-06-10T01:00:00Z'),
  new Date('2014-06-09T23:00:00Z')
)
// 2
```
<!-- {: data-highlight="differenceInHours("} -->

**Truncates partial units.** Minutes and seconds are dropped from the result. See [differenceInHours](https://date-fns.org/docs/differenceInHours).

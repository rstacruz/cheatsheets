---
title: How to format a date in another time zone with date-fns
link_title: Date in another zone
subtitle: Work in IANA time zones
logo: { set: icon-park-outline, name: calendar-three }
category: Date libraries
layout: snippet
parent: /date-fns
description: "Pass `in: tz('Asia/Tokyo')` to `format` to render a date in another IANA time zone."
created_at: 2026-11-29
updated: 2026-12-31
last_verified_at: 2026-12-31
last_verified_with: "date-fns 4.4.0, @date-fns/tz 1.5.0, @date-fns/utc 2.1.1, Node 26.15.1."
links:
  - title: date-fns time zones
    url: https://github.com/date-fns/tz#readme
  - title: "@date-fns/utc"
    url: https://github.com/date-fns/utc
---

## Time zones
<!-- {: .-snippets} -->

### Format in a zone
<!-- {: .-snippet} -->

```js
import { format } from 'date-fns'
import { tz } from '@date-fns/tz'

const date = new Date('2014-06-09T09:32:00Z')

format(date, 'yyyy-MM-dd HH:mm', {
  in: tz('Asia/Tokyo')
})
// '2014-06-09 18:32'
```
<!-- {: data-highlight="tz("} -->

**Passes the zone as context.** The `in` option applies to helpers whose result depends on the time zone. See [tz](https://github.com/date-fns/tz#tz).

### Build a zoned date
<!-- {: .-snippet} -->

```js
import { format } from 'date-fns'
import { TZDate } from '@date-fns/tz'

const tokyo = new TZDate(
  '2014-06-09T09:32:00Z', 'Asia/Tokyo'
)

format(tokyo, 'HH:mm') // '18:32'
```
<!-- {: data-highlight="new TZDate("} -->

**Keeps wall-clock fields.** `HH:mm` reads as Tokyo time regardless of the device zone. See [TZDate](https://github.com/date-fns/tz#tzdate).

### Format in UTC
<!-- {: .-snippet} -->

```js
import { format } from 'date-fns'
import { tz } from '@date-fns/tz'

const date = new Date('2014-06-09T09:32:00Z')

format(date, 'yyyy-MM-dd HH:mmXXX', {
  in: tz('UTC')
})
// '2014-06-09 09:32Z'
```
<!-- {: data-highlight="tz('UTC')"} -->

**Uses UTC as the context.** `XXX` prints the `Z` offset suffix. See [tz](https://github.com/date-fns/tz#tz).

### Treat a day as UTC
<!-- {: .-snippet} -->

```js
import { format } from 'date-fns'
import { UTCDate } from '@date-fns/utc'

format(new UTCDate('2014-06-09'), 'yyyy-MM-dd')
// '2014-06-09'
```
<!-- {: data-highlight="new UTCDate("} -->

**Avoids device-zone drift.** A `UTCDate` renders the same calendar day everywhere. See [@date-fns/utc](https://github.com/date-fns/utc).

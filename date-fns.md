---
title: date-fns
seo_title: date-fns cheatsheet — format, parse, add, diff
description: "date-fns reference: format, parse, add, subtract, differences, start and end of period, time zones and imports."
subtitle: Modular date utility library
logo: { set: icon-park-outline, name: calendar-three }
category: Date libraries
tier: t2
fragments:
  - "format(date)"
  - "'yyyy-MM-dd'"
  - "parseISO"
  - "addDays"
  - "subMonths"
  - "addBusinessDays"
  - "differenceInDays"
  - "startOfMonth"
  - "endOfDay"
  - "isValid"
  - "tz('Asia/Tokyo')"
  - "TZDate"
  - "UTCDate"
  - "import { format"
  - "date-fns/locale"
  - "startOfISOWeek"
created_at: 2026-11-29
updated: 2026-11-29
last_verified_at: 2026-11-29
last_verified_with: "date-fns 4.4.0, @date-fns/tz 1.5.0, @date-fns/utc 2.1.1, Node 26.13.1."
intro: |
  [date-fns](https://date-fns.org/) is a collection of pure, immutable functions for native `Date` objects. Import only the helpers you use.
links:
  - title: date-fns documentation
    url: https://date-fns.org/docs/
  - title: Time zones
    url: https://github.com/date-fns/tz#readme
  - title: GitHub repository
    url: https://github.com/date-fns/date-fns
---

## Formatting

### Format a date

```js
import { format } from 'date-fns'

const date = new Date('2014-06-09T09:32:00Z')

format(date, 'yyyy-MM-dd')    // '2014-06-09'
format(date, 'EEEE, MMMM do') // 'Monday, June 9th'
format(date, 'HH:mm:ss')      // '09:32:00'
```
<!-- {: data-highlight="format("} -->

Tokens are case-sensitive: `MM` is the month and `mm` is the minute.

See: [format](https://date-fns.org/docs/format)

### Tokens and locale

```js
import { format } from 'date-fns'
import { fr } from 'date-fns/locale/fr'

const date = new Date('2014-06-09T09:32:00Z')

format(date, 'MM/mm')     // '06/32'
format(date, "'on' EEEE") // 'on Monday'
format(date, 'EEEE, MMMM d', { locale: fr })
// 'lundi, juin 9'
```
<!-- {: data-highlight="'MM/mm'; { locale: fr }"} -->

Quotes escape literal text; locales ship as separate modules.

See: [format](https://date-fns.org/docs/format), [I18n](https://date-fns.org/docs/I18n)

## Tokens
<!-- {: .-three-column} -->

### Date tokens

| Token  | Output   | Description              |
| ------ | -------- | ------------------------ |
| `yyyy` | `2014`   | Year, four digits        |
| `yy`   | `14`     | Year, two digits         |
| `MMMM` | `June`   | Month name, full         |
| `MMM`  | `Jun`    | Month name, short        |
| `MM`   | `06`     | Month, two digits        |
| --- | --- | --- |
| `M`    | `6`      | Month, no leading zero   |
| `dd`   | `09`     | Day of month, two digits |
| `d`    | `9`      | Day of month             |
| `do`   | `9th`    | Day of month, ordinal    |
| `EEEE` | `Monday` | Weekday name, full       |
| `EEE`  | `Mon`    | Weekday name, short      |
<!-- {: .-headers} -->

Outputs assume 9 June 2014, 09:32:05.123 UTC.

See: [format](https://date-fns.org/docs/format)

### Time tokens

| Token | Output | Description               |
| ----- | ------ | ------------------------- |
| `HH`  | `09`   | Hour, 24-hour, two digits |
| `H`   | `9`    | Hour, 24-hour             |
| `hh`  | `09`   | Hour, 12-hour, two digits |
| `h`   | `9`    | Hour, 12-hour             |
| --- | --- | --- |
| `mm`  | `32`   | Minute, two digits        |
| `m`   | `32`   | Minute                    |
| `ss`  | `05`   | Second, two digits        |
| `s`   | `5`    | Second                    |
| --- | --- | --- |
| `SSS` | `123`  | Millisecond, three digits |
| `a`   | `AM`   | Meridiem                  |
<!-- {: .-headers} -->

See: [format](https://date-fns.org/docs/format)

### Zone tokens

| Token | Output  | Description                       |
| ----- | ------- | --------------------------------- |
| `X`   | `Z`     | Offset, narrow, `Z` at UTC        |
| `XX`  | `Z`     | Offset, without colon, `Z` at UTC |
| `XXX` | `Z`     | Offset, with colon, `Z` at UTC    |
| --- | --- | --- |
| `x`   | `+00`   | Offset, narrow                    |
| `xx`  | `+0000` | Offset, without colon             |
| `xxx` | `+00:00` | Offset, with colon              |
| --- | --- | --- |
| `O`   | `GMT+0` | GMT offset                        |
| `z`   | `GMT+0` | GMT offset, short                 |
<!-- {: .-headers} -->

Uppercase `X` tokens print `Z` at UTC; lowercase `x` tokens always print an offset.

See: [format](https://date-fns.org/docs/format)

## Parsing

### Parse an ISO string

```js
import { parseISO } from 'date-fns'

parseISO('2014-06-09T09:32:00Z').toISOString()
// '2014-06-09T09:32:00.000Z'
```
<!-- {: data-highlight="parseISO("} -->

Prefer strings that carry an explicit offset; date-only strings use the local zone.

See: [parseISO](https://date-fns.org/docs/parseISO)

### Parse a custom format

```js
import { isValid, parse } from 'date-fns'

parse('09/06/2014', 'dd/MM/yyyy', new Date())
// Date for 9 June 2014

isValid(parse('31/02/2014', 'dd/MM/yyyy', new Date()))
// false
```
<!-- {: data-highlight="parse("} -->

Missing fields come from the reference date; impossible dates return `Invalid Date`.

See: [parse](https://date-fns.org/docs/parse)

## Date math
<!-- {: .-three-column} -->

### Add and subtract

```js
import {
  addBusinessDays, addDays,
  format, subMonths
} from 'date-fns'

const date = new Date(
  '2014-06-09T09:32:00Z'
)

format(addDays(date, 7), 'yyyy-MM-dd')
// '2014-06-16'

format(subMonths(date, 2), 'yyyy-MM-dd')
// '2014-04-09'

const friday = new Date('2014-06-06')

format(
  addBusinessDays(friday, 3),
  'yyyy-MM-dd'
)
// '2014-06-11'
```
<!-- {: data-highlight="addDays(; subMonths(; addBusinessDays("} -->

All helpers return a new `Date`; `addBusinessDays` skips Saturdays and Sundays.

See: [addDays](https://date-fns.org/docs/addDays), [addBusinessDays](https://date-fns.org/docs/addBusinessDays)

### Start and end

```js
import {
  endOfDay, endOfMonth, format,
  startOfDay, startOfISOWeek,
  startOfMonth
} from 'date-fns'

const date = new Date(
  '2014-06-09T09:32:00Z'
)

format(startOfDay(date), 'HH:mm')
// '00:00'

format(endOfDay(date), 'HH:mm')
// '23:59'

format(startOfMonth(date), 'yyyy-MM-dd')
// '2014-06-01'

format(endOfMonth(date), 'yyyy-MM-dd')
// '2014-06-30'

format(startOfISOWeek(date), 'yyyy-MM-dd')
// '2014-06-09'
```
<!-- {: data-highlight="startOfDay; endOfDay; startOfMonth; endOfMonth"} -->

`endOf` helpers set the last millisecond of the period, not the first instant of the next one.

See: [startOfDay](https://date-fns.org/docs/startOfDay), [endOfMonth](https://date-fns.org/docs/endOfMonth)

### Differences

```js
import {
  differenceInCalendarDays,
  differenceInDays
} from 'date-fns'

const start = new Date(
  '2014-06-09T23:00:00Z'
)
const end = new Date(
  '2014-06-10T01:00:00Z'
)

differenceInDays(end, start) // 0

differenceInCalendarDays(end, start)
// 1

differenceInDays(
  new Date('2014-06-16'),
  new Date('2014-06-09')
)
// 7
```
<!-- {: data-highlight="differenceInDays; differenceInCalendarDays"} -->

`differenceInDays` counts full 24-hour spans; the calendar variant counts midnight crossings.

See: [differenceInDays](https://date-fns.org/docs/differenceInDays), [differenceInCalendarDays](https://date-fns.org/docs/differenceInCalendarDays)

## Time zones
<!-- {: .-three-column} -->

### Format in a zone

```js
import { format } from 'date-fns'
import { tz } from '@date-fns/tz'

format(
  new Date('2014-06-09T09:32:00Z'),
  'yyyy-MM-dd HH:mm',
  { in: tz('Asia/Tokyo') }
)
// '2014-06-09 18:32'
```
<!-- {: data-highlight="tz("} -->

The `in` context applies the zone to any date-fns helper without a separate formatter.

See: [tz](https://github.com/date-fns/tz#tz)

### Arithmetic in a zone

```js
import {
  addHours, format
} from 'date-fns'
import { TZDate } from '@date-fns/tz'

const tokyo = new TZDate(
  '2014-06-09T00:00:00Z', 'Asia/Tokyo'
)

format(
  addHours(tokyo, 2),
  'yyyy-MM-dd HH:mm'
)
// '2014-06-09 11:00'
```
<!-- {: data-highlight="new TZDate("} -->

`TZDate` keeps wall-clock fields in its zone, so arithmetic follows that zone's DST rules.

See: [TZDate](https://github.com/date-fns/tz#tzdate)

### UTC dates

```js
import { addDays, format } from 'date-fns'
import { UTCDate } from '@date-fns/utc'

const day = new UTCDate('2014-06-09')

format(addDays(day, 1), 'yyyy-MM-dd')
// '2014-06-10'

format(day, 'yyyy-MM-dd HH:mmXXX')
// '2014-06-09 00:00Z'
```
<!-- {: data-highlight="new UTCDate("} -->

`UTCDate` makes both the fields and the arithmetic independent of the machine's zone.

See: [@date-fns/utc](https://github.com/date-fns/utc)

## Imports

### Tree-shaking imports

```js
import { format, addDays } from 'date-fns'

format(new Date('2014-06-09'), 'yyyy-MM-dd')
// '2014-06-09'
```
<!-- {: data-highlight="import { format"} -->

v4 exports helpers from the package root; named imports let bundlers drop unused ones.

See: [Getting started](https://date-fns.org/docs/Getting-Started)

### Locale imports

```js
import { format } from 'date-fns'
import { fr } from 'date-fns/locale/fr'

format(new Date('2014-06-09'), 'EEEE, MMMM d', { locale: fr })
// 'lundi, juin 9'
```
<!-- {: data-highlight="date-fns/locale/fr"} -->

Locales are separate modules, so only the ones you import end up in the bundle.

See: [I18n](https://date-fns.org/docs/I18n)

## Also see
<!-- {: .-one-column} -->

- [Moment cheatsheet](./moment) _(devhints.io)_
- [JavaScript Date cheatsheet](./js-date) _(devhints.io)_
- [JavaScript Temporal cheatsheet](./js-temporal) _(devhints.io)_
- [Day.js cheatsheet](./dayjs) _(devhints.io)_
- [Luxon cheatsheet](./luxon) _(devhints.io)_

---
title: JavaScript Date
seo_title: JavaScript Date cheatsheet — parsing, getters, setters
description: JavaScript Date represents a moment in time. Constructors, conversions, getters, setters, and formatting methods are covered with examples.
subtitle: Date and time API
logo: { set: icon-park-outline, name: calendar-dot }
category: JavaScript
weight: -3
created_at: 2015-01-16
updated: 2026-11-25
last_verified_with: "ECMAScript 2026."
tier: t3
intro: |
  JavaScript [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date) represents a moment in time.
links:
  - title: Date reference
    url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date
---

## Date

### Constructor

#### Now

```js
// Now
new Date()
```
<!-- {: data-highlight="new Date()"} -->

#### From timestamp

```js
// ms since epoch
new Date(1393678859000)
```
<!-- {: data-highlight="1393678859000"} -->

#### From a date string

```js
// Date format
new Date("March 1, 2014 13:00:59")
```
<!-- {: data-highlight='"March 1, 2014 13:00:59"'} -->

#### From ISO 8601

```js
// ISO date format
new Date("2014-03-01T13:00:59")
```
<!-- {: data-highlight='"2014-03-01T13:00:59"'} -->

#### From components

```js
new Date(2014, 2, 1, 13, 0, 59, 0)
```
<!-- {: data-highlight="2014, 2, 1, 13, 0, 59, 0"} -->

See: [Date() constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/Date) _(developer.mozilla.org)_

[ISO 8601 cheatsheet](./iso8601)
<!-- {: .-crosslink} -->

### Arguments

| Date | Year | Month | Day | Hour | Min | Sec | Milli |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `new Date(` | `2014,` | `2,`  | `1,` | `13,` | `0,` | `59,` | `0)`  |
| Date        | Year    | Month | Day  | Hour  | Min  | Sec   | Milli |

<!-- {: .-css-breakdown} -->

Months are zero-indexed (eg, January is `0`).

See: [Date() constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/Date) _(developer.mozilla.org)_

### Conversion

| Method                   | Result                                      |
| ---                      | ---                                         |
| `d.toString()`           | `"Sat Mar 01 2014 13:00:59 GMT+0000 (GMT)"` |
| `d.toTimeString()`       | `"13:00:59 GMT+0000 (GMT)"`                 |
| `d.toUTCString()`        | `"Sat, 01 Mar 2014 13:00:59 GMT"`           |
| ---                      | ---                                         |
| `d.toDateString()`       | `"Sat Mar 01 2014"`                         |
| `d.toISOString()`        | `"2014-03-01T13:00:59.000Z"`                |
| `d.toLocaleString()`     | `"3/1/2014, 1:00:59 PM"`                    |
| `d.toLocaleTimeString()` | `"1:00:59 PM"`                              |
| ---                      | ---                                         |
| `d.getTime()`            | `1393678859000`                             |

String results depend on the timezone and locale.

See: [toISOString()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/toISOString), [toUTCString()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/toUTCString), [toLocaleString()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/toLocaleString) _(developer.mozilla.org)_

## Accessing

### Getters

| Method                 | Result            |
| ---                    | ---               |
| `.getDate()`           | `1..31`           |
| `.getDay()`            | `0..6` (sun..sat) |
| `.getFullYear()`       | `2014`            |
| `.getMonth()`          | `0..11`           |
| ---                    | ---               |
| `.getHours()`          | `0..23`           |
| `.getMinutes()`        | `0..59`           |
| `.getSeconds()`        | `0..59`           |
| `.getMilliseconds()`   | `0..999`          |
| ---                    | ---               |
| `.getTime()`           | ms since epoch    |
| `.getTimezoneOffset()` | minutes           |

See: [getTime()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getTime), [getTimezoneOffset()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getTimezoneOffset) _(developer.mozilla.org)_

### Setters

| Method                     | Result         |
| ---                        | ---            |
| `.setDate` _(val)_         | ms since epoch |
| `.setFullYear` _(val)_     | ms since epoch |
| `.setMonth` _(val)_        | ms since epoch |
| ---                        | ---            |
| `.setHours` _(val)_        | ms since epoch |
| `.setMinutes` _(val)_      | ms since epoch |
| `.setSeconds` _(val)_      | ms since epoch |
| `.setMilliseconds` _(val)_ | ms since epoch |
| ---                        | ---            |
| `.setTime` _(val)_         | ms since epoch |

UTC versions are also available (eg, `.getUTCDate()`, `.setUTCDate()`, etc).

See: [setTime()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/setTime) _(developer.mozilla.org)_

## Also see

[JavaScript Temporal cheatsheet](./js-temporal)

<!-- {: .-crosslink} -->

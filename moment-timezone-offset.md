---
title: How to format and parse UTC offsets with Moment Timezone
link_title: Format UTC offsets
subtitle: Read and keep offsets
logo: { set: icon-park-outline, name: time }
category: Date libraries
layout: snippet
parent: /moment-timezone
description: "Call `format('YYYY-MM-DD HH:mm z Z')` to print a zoned date's abbreviation and numeric UTC offset."
created_at: 2026-11-29
updated: 2026-11-29
last_verified_with: "Moment Timezone 0.6.6, Node 26.13.1."
links:
  - title: Formatting additions
    url: https://momentjs.com/timezone/docs/#/using-timezones/formatting/
  - title: Parse zone
    url: https://momentjs.com/docs/#/parsing/parse-zone/
---

## Formatting offsets
<!-- {: .-snippets} -->

### Format with an offset
<!-- {: .-snippet} -->

```js
moment.tz('2024-07-04 17:30',
  'America/New_York')
  .format('YYYY-MM-DD HH:mm z Z')
// "2024-07-04 17:30 EDT -04:00"
```
<!-- {: data-highlight="z Z"} -->

**Adds zone tokens.** `z` is the abbreviation and `Z` the numeric offset; see [Formatting additions](https://momentjs.com/timezone/docs/#/using-timezones/formatting/).

### Read the offset
<!-- {: .-snippet} -->

```js
const m = moment.tz(
  '2024-07-04 17:30',
  'America/New_York')
m.utcOffset()  // -240
m.format('ZZ') // "-0400"
```
<!-- {: data-highlight="utcOffset()"} -->

**Returns minutes from UTC.** `ZZ` prints the same offset as `+/-HHmm`; see [Formatting additions](https://momentjs.com/timezone/docs/#/using-timezones/formatting/).

### Keep a parsed offset
<!-- {: .-snippet} -->

```js
moment.parseZone(
  '2024-07-04T17:30:00+02:00')
  .format()
// "2024-07-04T17:30:00+02:00"
```
<!-- {: data-highlight="parseZone("} -->

**Preserves the input offset.** `parseZone()` does not convert to the local zone; see [Parse zone](https://momentjs.com/docs/#/parsing/parse-zone/).

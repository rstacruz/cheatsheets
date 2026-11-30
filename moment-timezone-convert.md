---
title: How to convert a date to another time zone with Moment Timezone
link_title: Convert time zones
subtitle: Convert an instant or clock
logo: { set: icon-park-outline, name: time }
category: Date libraries
layout: snippet
parent: /moment-timezone
description: "Use `.tz('Europe/Paris')` to display the same instant in another zone with the correct offset."
created_at: 2026-11-29
updated: 2026-11-29
last_verified_with: "Moment Timezone 0.6.6, Node 26.13.1."
links:
  - title: Converting to zone
    url: https://momentjs.com/timezone/docs/#/using-timezones/converting-to-zone/
---

## Converting zones
<!-- {: .-snippets} -->

### Convert an instant
<!-- {: .-snippet} -->

```js
moment.utc('2014-06-09T13:32:00Z')
  .tz('Europe/Paris')
  .format('YYYY-MM-DD HH:mm z Z')
// "2014-06-09 15:32 CEST +02:00"
```
<!-- {: data-highlight=".tz("} -->

**Keeps the same instant.** `moment#tz` changes the display zone and its offset; see [Converting to zone](https://momentjs.com/timezone/docs/#/using-timezones/converting-to-zone/).

### Keep the wall clock
<!-- {: .-snippet} -->

```js
const m = moment.tz(
  '2024-07-04 17:30',
  'America/New_York')

m.clone().tz('Asia/Tokyo', true)
  .format('YYYY-MM-DD HH:mm')
// "2024-07-04 17:30"
```
<!-- {: data-highlight=".tz('Asia/Tokyo', true)"} -->

**Keeps the wall time.** Passing `true` changes the zone without converting the clock, so the instant moves; see [Converting to zone](https://momentjs.com/timezone/docs/#/using-timezones/converting-to-zone/).

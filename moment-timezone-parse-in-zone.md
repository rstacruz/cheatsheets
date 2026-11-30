---
title: How to parse a date in a time zone with Moment Timezone
link_title: Parse in a time zone
subtitle: moment.tz wall-clock parsing
logo: { set: icon-park-outline, name: time }
category: Date libraries
layout: snippet
parent: /moment-timezone
description: "Call `moment.tz('2014-06-09 09:32', 'America/New_York')` to parse wall time in that zone with its DST rules."
created_at: 2026-11-29
updated: 2026-11-29
last_verified_with: "Moment Timezone 0.6.6, Node 26.13.1."
links:
  - title: Parsing in zone
    url: https://momentjs.com/timezone/docs/#/using-timezones/parsing-in-zone/
---

## Parsing in a zone
<!-- {: .-snippets} -->

### Parse wall time
<!-- {: .-snippet} -->

```js
moment.tz('2014-06-09 09:32',
  'America/New_York').format()
// "2014-06-09T09:32:00-04:00"
```
<!-- {: data-highlight="moment.tz("} -->

**Reads wall time.** The last argument names the zone, so the offset follows its DST rules. See [Parsing in zone](https://momentjs.com/timezone/docs/#/using-timezones/parsing-in-zone/).

### Supply a format
<!-- {: .-snippet} -->

```js
moment.tz('May 12th 2014 8PM',
  'MMM Do YYYY hA',
  'America/New_York').format()
// "2014-05-12T20:00:00-04:00"
```
<!-- {: data-highlight="'MMM Do YYYY hA'"} -->

**Matches a custom format.** Non-ISO strings need a format before the zone; see [Parsing in zone](https://momentjs.com/timezone/docs/#/using-timezones/parsing-in-zone/).

### Parse strictly
<!-- {: .-snippet} -->

```js
moment.tz('2014-06-09T09:32',
  'YYYY-MM-DD HH:mm', true,
  'America/New_York').isValid()
// false
```
<!-- {: data-highlight="true"} -->

**Rejects a format mismatch.** The flag goes before the zone, not after it; see [Parsing in zone](https://momentjs.com/timezone/docs/#/using-timezones/parsing-in-zone/).

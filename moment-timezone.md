---
title: Moment Timezone
seo_title: Moment Timezone cheatsheet — zones, DST, offsets
description: "Moment Timezone reference: parse in named zones, convert instants, zone data, DST, and UTC offsets."
subtitle: IANA time zones for Moment
logo: { set: icon-park-outline, name: globe }
category: Date libraries
created_at: 2026-11-29
updated: 2026-11-29
last_verified_at: 2026-11-29
last_verified_with: "Moment.js 2.31.0, Moment Timezone 0.6.6, Node 26.13.1."
tier: t3
keywords: [moment timezone, moment.tz, DST, UTC offset, IANA zones]
intro: |
  [Moment Timezone](https://momentjs.com/timezone/) adds IANA time zones to Moment.js: parse wall-clock times in named zones, convert instants, and handle DST.
links:
  - title: Moment Timezone documentation
    url: https://momentjs.com/timezone/docs/
  - title: Moment Timezone guides
    url: https://momentjs.com/timezone/guides/
  - title: Parsing ambiguous inputs
    url: https://momentjs.com/timezone/docs/#/using-timezones/parsing-ambiguous-inputs/
---

## Get started
<!-- {: .-three-column} -->

### Install

#### npm

```sh
npm install moment-timezone
```
<!-- {: data-highlight="npm install"} -->

#### Import

```js
import moment from 'moment-timezone'
```
<!-- {: data-highlight="from 'moment-timezone'"} -->

Import only from `moment-timezone`: it extends Moment and preloads all zone data in Node. In browsers, load `moment.js` then a `moment-timezone-with-data*.js` bundle.

See: [Use it](https://momentjs.com/timezone/docs/#/use-it/)

### Parse in a zone

```js
moment.tz('2014-06-09 09:32',
  'America/New_York').format()
// "2014-06-09T09:32:00-04:00"

moment.tz('2014-06-09 09:32',
  'YYYY-MM-DD HH:mm', true,
  'America/New_York').isValid()
// true
```
<!-- {: data-highlight="moment.tz("} -->

The zone is the last argument. Input without an offset is read as wall time there, with the DST-aware offset for that date. Pass `true` before the zone to parse strictly.

See: [Parsing in zone](https://momentjs.com/timezone/docs/#/using-timezones/parsing-in-zone/)

### Convert to a zone

```js
moment.utc('2014-06-09T13:32:00Z')
  .tz('Europe/Paris')
  .format('YYYY-MM-DD HH:mm z Z')
// "2014-06-09 15:32 CEST +02:00"

moment.tz('2024-07-04 17:30',
  'America/New_York')
  .tz('Asia/Tokyo')
  .format('YYYY-MM-DD HH:mm z')
// "2024-07-05 06:30 JST"
```
<!-- {: data-highlight=".tz("} -->

`moment#tz` changes the display zone while keeping the instant. `moment.tz(...)` instead parses naive input as wall time in its zone.

See: [Converting to zone](https://momentjs.com/timezone/docs/#/using-timezones/converting-to-zone/)

### Keep the wall clock

```js
const m = moment.tz('2024-07-04 17:30',
  'America/New_York')

m.clone().tz('Asia/Tokyo')
  .format('YYYY-MM-DD HH:mm')
// "2024-07-05 06:30"

m.clone().tz('Asia/Tokyo', true)
  .format('YYYY-MM-DD HH:mm')
// "2024-07-04 17:30"
```
<!-- {: data-highlight=".tz('Asia/Tokyo', true)"} -->

With `true`, only the zone and offset change: the clock stays at 17:30 but the instant moves. `moment#tz` mutates, so clone before comparing.

See: [Converting to zone](https://momentjs.com/timezone/docs/#/using-timezones/converting-to-zone/)

## Format and parse
<!-- {: .-three-column} -->

### Format with an offset

```js
moment.tz('2024-07-04 17:30',
  'America/New_York')
  .format('YYYY-MM-DD HH:mm z Z')
// "2024-07-04 17:30 EDT -04:00"

moment.tz('2024-07-04 17:30',
  'America/New_York').format('ZZ')
// "-0400"
```
<!-- {: data-highlight="z Z; ZZ"} -->

`z` is the zone abbreviation, or a numeric offset where no abbreviation exists; `Z` is `±HH:mm` and `ZZ` is `±HHmm`. `zoneAbbr()` returns the abbreviation.

See: [Formatting additions](https://momentjs.com/timezone/docs/#/using-timezones/formatting/)

### Parse an offset

```js
moment.parseZone(
  '2024-07-04T17:30:00+02:00')
  .format()
// "2024-07-04T17:30:00+02:00"

moment.parseZone(
  '2024-07-04T17:30:00+02:00')
  .utcOffset()
// 120

moment.tz('2024-07-04T17:30:00+02:00',
  'Europe/Paris').format()
// "2024-07-04T17:30:00+02:00"
```
<!-- {: data-highlight="parseZone("} -->

`parseZone()` keeps the string's offset instead of converting to the local zone. `moment.tz(input, zone)` uses an offset in the input for parsing, then displays the named zone.

See: [Parsing in zone](https://momentjs.com/timezone/docs/#/using-timezones/parsing-in-zone/)

### UTC and Unix time

```js
moment.tz('2024-07-04 17:30',
  'America/New_York').utc().format()
// "2024-07-04T21:30:00Z"

moment.tz('2024-07-04 17:30',
  'America/New_York').toISOString()
// "2024-07-04T21:30:00.000Z"

moment.tz('2024-07-04 17:30',
  'America/New_York').unix()
// 1720128600
```
<!-- {: data-highlight="utc(); toISOString(); unix()"} -->

These are the same instant as 17:30 in New York. A display zone never changes the underlying timestamp.

See: [Displaying as UTC](https://momentjs.com/docs/#/displaying/as-utc/)

## Zones
<!-- {: .-three-column} -->

### Inspect a zone

```js
const z = moment.tz.zone(
  'America/New_York')

z.name  // "America/New_York"

z.abbr(Date.UTC(2024, 6, 4))
// "EDT"

z.abbr(Date.UTC(2024, 0, 4))
// "EST"

z.utcOffset(Date.UTC(2024, 6, 4))
// 240
```
<!-- {: data-highlight="moment.tz.zone("} -->

A `Zone` carries transition data. Offsets are minutes with inverted signs, as IANA requires; `utcOffset()` returns the offset for a timestamp.

See: [Zone object](https://momentjs.com/timezone/docs/#/zone-object/)

### List zones

```js
moment.tz.names()
// ["Africa/Abidjan", "Africa/Accra", ...]

moment.tz.zonesForCountry('US')
// ["America/Adak",
//  "America/Anchorage", ...]

moment.tz.zonesForCountry('CN', true)
// [{ name: "Asia/Shanghai",
//   offset: -480 }, ...]
```
<!-- {: data-highlight="moment.tz.names(); zonesForCountry("} -->

`names()` lists loaded IANA identifiers; `zonesForCountry()` takes an ISO two-letter code. Pass `true` for current offsets, which are inverted and change with DST.

See: [Getting zone names](https://momentjs.com/timezone/docs/#/using-timezones/getting-zone-names/)

### Guess the zone

#### Detect

```js
moment.tz.guess()
// e.g. "America/New_York"

moment.tz.guess(true)  // ignore the cache
```
<!-- {: data-highlight="moment.tz.guess("} -->

#### Set a default

```js
moment.tz.setDefault('UTC')
moment('2014-06-09 09:32').format()
// "2014-06-09T09:32:00Z"

moment.tz.setDefault()
// restore the environment zone
```
<!-- {: data-highlight="setDefault("} -->

`guess()` uses `Intl` where available and caches its answer; pass `true` if the user may have moved. The default is global and leaves an explicit `moment.tz(..., zone)` alone.

See: [Guessing user zone](https://momentjs.com/timezone/docs/#/using-timezones/guessing-user-timezone/)

## DST and gaps
<!-- {: .-three-column} -->

### Spring forward

```js
moment.tz('2024-03-10 02:30',
  'America/New_York').format()
// "2024-03-10T03:30:00-04:00"
```
<!-- {: data-highlight="'2024-03-10 02:30'"} -->

Nonexistent wall times shift forward by the gap, usually an hour. Parsing in the zone keeps the DST rules that `new Date()` cannot know.

See: [Parsing ambiguities](https://momentjs.com/timezone/docs/#/using-timezones/parsing-ambiguous-inputs/)

### Fall back

```js
moment.tz('2024-11-03 01:30',
  'America/New_York').format()
// "2024-11-03T01:30:00-04:00"

moment.tz('2024-11-03 01:30 -05:00',
  'YYYY-MM-DD HH:mm Z',
  'America/New_York').format()
// "2024-11-03T01:30:00-05:00"
```
<!-- {: data-highlight="'2024-11-03 01:30'"} -->

A repeated hour resolves to the earlier instance. Include an offset in the input to select the later one.

See: [Parsing ambiguities](https://momentjs.com/timezone/docs/#/using-timezones/parsing-ambiguous-inputs/)

[Moment.js cheatsheet](./moment)
<!-- {: .-crosslink} -->

## Also see
<!-- {: .-one-column} -->

* [Date & time formats cheatsheet](./datetime) _(devhints.io)_
* [Moment Timezone guides](https://momentjs.com/timezone/guides/) _(momentjs.com)_
<!-- {: .-also-see} -->

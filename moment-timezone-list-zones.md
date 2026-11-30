---
title: How to list time zones in Moment Timezone
link_title: List time zones
subtitle: List and inspect zones
logo: { set: icon-park-outline, name: time }
category: Date libraries
layout: snippet
parent: /moment-timezone
description: "Use `moment.tz.names()` to list every loaded IANA zone identifier; `zonesForCountry` filters by ISO code."
created_at: 2026-11-29
updated: 2026-11-29
last_verified_with: "Moment Timezone 0.6.6, Node 26.13.1."
links:
  - title: Getting zone names
    url: https://momentjs.com/timezone/docs/#/using-timezones/getting-zone-names/
  - title: Zone object
    url: https://momentjs.com/timezone/docs/#/zone-object/
---

## Finding zones
<!-- {: .-snippets} -->

### List all zones
<!-- {: .-snippet} -->

```js
moment.tz.names().slice(0, 2)
// ["Africa/Abidjan", "Africa/Accra"]
```
<!-- {: data-highlight="moment.tz.names()"} -->

**Lists loaded identifiers.** `names()` returns every IANA zone in the loaded data; see [Getting zone names](https://momentjs.com/timezone/docs/#/using-timezones/getting-zone-names/).

### Filter by country
<!-- {: .-snippet} -->

```js
moment.tz.zonesForCountry('US').slice(0, 2)
// ["America/Adak", "America/Anchorage"]
```
<!-- {: data-highlight="zonesForCountry("} -->

**Takes an ISO country code.** Pass `true` as the second argument to add current offsets; see [Country zones](https://momentjs.com/timezone/docs/#/using-timezones/getting-country-zones/).

### Inspect a zone
<!-- {: .-snippet} -->

```js
const z = moment.tz.zone(
  'America/New_York')
z.name   // "America/New_York"
z.abbr(Date.UTC(2024, 6, 4))  // "EDT"
```
<!-- {: data-highlight="moment.tz.zone("} -->

**Exposes transition data.** `abbr()` and `utcOffset()` take a timestamp in milliseconds; see [Zone object](https://momentjs.com/timezone/docs/#/zone-object/).

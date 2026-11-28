---
title: How to handle DST with Moment Timezone
link_title: Handle DST changes
subtitle: Gaps and repeated hours
logo: { set: icon-park-outline, name: time }
category: Date libraries
layout: snippet
created_at: 2026-11-29
updated: 2026-11-29
last_verified_with: "Moment Timezone 0.6.6, Node 26.13.1."
links:
  - title: Parsing ambiguities
    url: https://momentjs.com/timezone/docs/#/using-timezones/parsing-ambiguous-inputs/
---

## DST transitions
<!-- {: .-snippets} -->

### Skip the spring gap
<!-- {: .-snippet} -->

```js
moment.tz('2024-03-10 02:30',
  'America/New_York').format()
// "2024-03-10T03:30:00-04:00"
```
<!-- {: data-highlight="'2024-03-10 02:30'"} -->

**Shifts missing times forward.** Nonexistent wall times move by the gap, usually one hour; see [Parsing ambiguities](https://momentjs.com/timezone/docs/#/using-timezones/parsing-ambiguous-inputs/).

### Pick an autumn hour
<!-- {: .-snippet} -->

```js
moment.tz('2024-11-03 01:30',
  'America/New_York').format()
// "2024-11-03T01:30:00-04:00"
```
<!-- {: data-highlight="'2024-11-03 01:30'"} -->

**Uses the earlier instance.** A repeated hour defaults to the daylight offset; see [Parsing ambiguities](https://momentjs.com/timezone/docs/#/using-timezones/parsing-ambiguous-inputs/).

### Select the later hour
<!-- {: .-snippet} -->

```js
moment.tz('2024-11-03 01:30 -05:00',
  'YYYY-MM-DD HH:mm Z',
  'America/New_York').format()
// "2024-11-03T01:30:00-05:00"
```
<!-- {: data-highlight="-05:00"} -->

**Includes the offset.** An offset in the input disambiguates the second instance; see [Parsing ambiguities](https://momentjs.com/timezone/docs/#/using-timezones/parsing-ambiguous-inputs/).

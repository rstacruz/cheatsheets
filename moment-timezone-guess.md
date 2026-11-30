---
title: How to detect a user's time zone with Moment Timezone
link_title: Guess the time zone
subtitle: Detect and set the zone
logo: { set: icon-park-outline, name: time }
category: Date libraries
layout: snippet
parent: /moment-timezone
description: "Use `moment.tz.guess` to detect the user's zone from the environment; the first answer is cached."
created_at: 2026-11-29
updated: 2026-11-29
last_verified_with: "Moment Timezone 0.6.6, Node 26.13.1."
links:
  - title: Guessing user zone
    url: https://momentjs.com/timezone/docs/#/using-timezones/guessing-user-timezone/
  - title: Default time zone
    url: https://momentjs.com/timezone/docs/#/using-timezones/default-timezone/
---

## Detecting zones
<!-- {: .-snippets} -->

### Guess the zone
<!-- {: .-snippet} -->

```js
moment.tz.guess()
// e.g. "America/New_York"
```
<!-- {: data-highlight="moment.tz.guess("} -->

**Asks the environment.** `guess()` uses `Intl` where available and falls back to date probes; see [Guessing user zone](https://momentjs.com/timezone/docs/#/using-timezones/guessing-user-timezone/).

### Refresh the guess
<!-- {: .-snippet} -->

```js
moment.tz.guess(true)
// re-detects, ignoring the cache
```
<!-- {: data-highlight="guess(true)"} -->

**Bypasses the cache.** The first answer is cached, so pass `true` when the user may have moved; see [Guessing user zone](https://momentjs.com/timezone/docs/#/using-timezones/guessing-user-timezone/).

### Set a default
<!-- {: .-snippet} -->

```js
moment.tz.setDefault('UTC')
moment('2014-06-09 09:32').format()
// "2014-06-09T09:32:00Z"

moment.tz.setDefault()  // restore local
```
<!-- {: data-highlight="setDefault("} -->

**Sets a global default.** It changes plain `moment()` parsing but not an explicit `moment.tz(..., zone)`; see [Default time zone](https://momentjs.com/timezone/docs/#/using-timezones/default-timezone/).

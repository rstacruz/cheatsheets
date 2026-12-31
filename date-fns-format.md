---
title: How to format a date with date-fns
link_title: Format a date with date-fns
subtitle: Turn Date values into strings
logo: { set: icon-park-outline, name: calendar-three }
category: Date libraries
layout: snippet
parent: /date-fns
description: "Call `format(date, 'yyyy-MM-dd')` or `format(date, 'h:mm a')` to turn a Date into a string."
created_at: 2026-11-29
updated: 2026-12-31
last_verified_at: 2026-12-31
last_verified_with: "date-fns 4.4.0, Node 26.15.1."
links:
  - title: date-fns format
    url: https://date-fns.org/docs/format
---

## Formatting
<!-- {: .-snippets} -->

### Date and time tokens
<!-- {: .-snippet} -->

```js
import { format } from 'date-fns'

const date = new Date(2014, 5, 9, 9, 32)

format(date, 'yyyy-MM-dd') // '2014-06-09'
format(date, 'h:mm a')     // '9:32 AM'
```
<!-- {: data-highlight="'yyyy-MM-dd'; 'h:mm a'"} -->

**Formats with tokens.** `yyyy` is the year and `h` is a 12-hour clock. See [format](https://date-fns.org/docs/format).

### Names and ordinals
<!-- {: .-snippet} -->

```js
import { format } from 'date-fns'

const date = new Date(2014, 5, 9, 9, 32)

format(date, 'EEEE, MMMM do')
// 'Monday, June 9th'
```
<!-- {: data-highlight="'EEEE, MMMM do'"} -->

**Spells out names.** `EEEE` is the weekday, `MMMM` the month, and `do` the ordinal day. See [format](https://date-fns.org/docs/format).

### Literal text and token case
<!-- {: .-snippet} -->

```js
import { format } from 'date-fns'

const date = new Date(2014, 5, 9, 9, 32)

format(date, "'on' EEEE") // 'on Monday'
format(date, 'MM/mm')     // '06/32'
```
<!-- {: data-highlight="'on' EEEE"} -->

**Quotes and token case.** Single quotes escape literal words; `MM` means month while `mm` means minute. See [format](https://date-fns.org/docs/format).

### Locale names
<!-- {: .-snippet} -->

```js
import { format } from 'date-fns'
import { fr } from 'date-fns/locale/fr'

const date = new Date(2014, 5, 9, 9, 32)

format(date, 'EEEE, MMMM d', { locale: fr })
// 'lundi, juin 9'
```
<!-- {: data-highlight="{ locale: fr }"} -->

**Uses imported locale data.** Names follow the locale you pass in the options. See [I18n](https://date-fns.org/docs/I18n).

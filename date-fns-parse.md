---
title: How to parse a date string with date-fns
link_title: Parse a date with date-fns
subtitle: Read strings as Date values
logo: { set: icon-park-outline, name: calendar-three }
category: Date libraries
layout: snippet
parent: /date-fns
description: "Call `parseISO('2014-06-09T09:32:00Z')` to read an ISO 8601 string into a Date with an explicit offset."
created_at: 2026-11-29
updated: 2026-12-31
last_verified_at: 2026-12-31
last_verified_with: "date-fns 4.4.0, Node 26.15.1."
links:
  - title: date-fns parseISO
    url: https://date-fns.org/docs/parseISO
  - title: date-fns parse
    url: https://date-fns.org/docs/parse
---

## Parsing
<!-- {: .-snippets} -->

### ISO strings
<!-- {: .-snippet} -->

```js
import { parseISO } from 'date-fns'

parseISO('2014-06-09T09:32:00Z').toISOString()
// '2014-06-09T09:32:00.000Z'
```
<!-- {: data-highlight="parseISO("} -->

**Reads ISO 8601 strings.** Keep an explicit offset so the instant is unambiguous. See [parseISO](https://date-fns.org/docs/parseISO).

### Date-only strings
<!-- {: .-snippet} -->

```js
import { parseISO } from 'date-fns'

parseISO('2014-06-09').toISOString()
// '2014-06-09T00:00:00.000Z' in UTC
```
<!-- {: data-highlight="'2014-06-09'"} -->

**Uses the local zone.** In Los Angeles the same string parses as `07:00Z` on that day. See [parseISO](https://date-fns.org/docs/parseISO).

### Custom formats
<!-- {: .-snippet} -->

```js
import { format, parse } from 'date-fns'

const date = parse(
  '09/06/2014', 'dd/MM/yyyy', new Date()
)

format(date, 'yyyy-MM-dd') // '2014-06-09'
```
<!-- {: data-highlight="parse("} -->

**Matches a token pattern.** Missing fields come from the reference date passed last. See [parse](https://date-fns.org/docs/parse).

### Invalid input
<!-- {: .-snippet} -->

```js
import { isValid, parse } from 'date-fns'

isValid(parse(
  '31/02/2014', 'dd/MM/yyyy', new Date()
))
// false
```
<!-- {: data-highlight="isValid("} -->

**Checks before formatting.** Impossible dates return `Invalid Date`, which throws when formatted. See [isValid](https://date-fns.org/docs/isValid).

---
title: How to format a date in React Native with date-fns
link_title: Format dates in React Native
subtitle: Format dates on mobile
logo: { set: icon-park-outline, name: calendar-three }
category: Date libraries
layout: snippet
parent: /date-fns
description: "Call `format(new Date(value), 'MMM d, yyyy')` to render a date label inside a React Native `Text`."
created_at: 2026-11-29
updated: 2026-12-31
last_verified_at: 2026-12-31
last_verified_with: "date-fns 4.4.0, @date-fns/tz 1.5.0, @date-fns/utc 2.1.1, Node 26.15.1."
links:
  - title: date-fns time zones
    url: https://github.com/date-fns/tz#readme
  - title: date-fns format
    url: https://date-fns.org/docs/format
---

## React Native
<!-- {: .-snippets} -->

### Format in a Text
<!-- {: .-snippet} -->

```jsx
import { format } from 'date-fns'
import { Text } from 'react-native'

export function DateLabel({ value }) {
  const label = format(
    new Date(value), 'MMM d, yyyy'
  )

  return <Text>{label}</Text>
}
```
<!-- {: data-highlight="'MMM d, yyyy'"} -->

**Formats the label only.** The `Text` child renders `Jun 9, 2014` for that ISO string. See [format](https://date-fns.org/docs/format).

### Zone-aware labels
<!-- {: .-snippet} -->

```js
import { format } from 'date-fns'
import { TZDate } from '@date-fns/tz'

const tokyo = new TZDate(
  '2014-06-09T09:32:00Z', 'Asia/Tokyo'
)

format(tokyo, 'HH:mm') // '18:32'
```
<!-- {: data-highlight="new TZDate("} -->

**Uses IANA zone data.** `HH:mm` reads as Tokyo time on the device; Hermes needs Format.JS polyfills for `@date-fns/tz` time-zone data. See [TZDate](https://github.com/date-fns/tz#tzdate).

### UTC calendar days
<!-- {: .-snippet} -->

```js
import { format } from 'date-fns'
import { UTCDate } from '@date-fns/utc'

format(new UTCDate('2014-06-09'), 'yyyy-MM-dd')
// '2014-06-09'
```
<!-- {: data-highlight="new UTCDate("} -->

**Keeps calendar days stable.** The label does not follow the device's zone. See [@date-fns/utc](https://github.com/date-fns/utc).

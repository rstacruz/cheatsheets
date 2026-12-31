---
title: How to format a date in React with date-fns
link_title: Format dates in React
subtitle: Render dates in components
logo: { set: icon-park-outline, name: calendar-three }
category: Date libraries
layout: snippet
parent: /date-fns
description: "Render a formatted date in React with `format(date, 'MMM d, yyyy')` inside `<time dateTime={createdAt}>`; keep the ISO value machine-readable."
created_at: 2026-11-29
updated: 2026-12-31
last_verified_at: 2026-12-31
last_verified_with: "date-fns 4.4.0, React 19.3.1, Node 26.15.1."
links:
  - title: date-fns format
    url: https://date-fns.org/docs/format
  - title: date-fns formatDistance
    url: https://date-fns.org/docs/formatDistance
---

## React
<!-- {: .-snippets} -->

### Format in a component
<!-- {: .-snippet} -->

```jsx
import { format } from 'date-fns'

export function PostedAt({ createdAt }) {
  const date = new Date(createdAt)

  return (
    <time dateTime={createdAt}>
      {format(date, 'MMM d, yyyy')}
    </time>
  )
}
```
<!-- {: data-highlight="'MMM d, yyyy'"} -->

**Keeps a machine-readable value.** `Jun 9, 2014` is the label; `dateTime` keeps the ISO string. See [format](https://date-fns.org/docs/format).

### Relative time
<!-- {: .-snippet} -->

```js
import { formatDistance } from 'date-fns'

const then = new Date('2014-06-01')
const now = new Date('2014-06-09')

formatDistance(then, now, { addSuffix: true })
// '8 days ago'
```
<!-- {: data-highlight="formatDistance("} -->

**Uses an explicit reference date.** Pass `now` in tests so snapshots do not shift. See [formatDistance](https://date-fns.org/docs/formatDistance).

### Avoid hydration drift
<!-- {: .-snippet} -->

```jsx
import { useEffect, useState } from 'react'
import { format } from 'date-fns'

export function LocalTime({ value }) {
  const [label, setLabel] = useState('')

  useEffect(() => {
    setLabel(format(new Date(value), 'PPpp'))
  }, [value])

  return <time>{label}</time>
}
```
<!-- {: data-highlight="useEffect("} -->

**Formats after mount.** Client-only rendering avoids mismatched local times during hydration. See [useEffect](https://react.dev/reference/react/useEffect).

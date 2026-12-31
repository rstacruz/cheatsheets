---
title: How to persist a Jotai atom to localStorage
link_title: Jotai atom localStorage
subtitle: Persist atoms to localStorage
logo: { set: icon-park-outline, name: save }
category: JavaScript frameworks
layout: snippet
parent: /jotai
description: 'Persist with `atomWithStorage("dark-mode", false)` from `jotai/utils`; it JSON-serializes to localStorage and syncs tabs.'
created_at: 2026-12-13
updated: 2026-12-13
last_verified_with: "Jotai 3.1.0."
links:
  - title: atomWithStorage
    url: https://jotai.org/docs/utilities/storage
  - title: Jotai cheatsheet
    url: /jotai
---

## Persisting atoms
<!-- {: .-snippets} -->

### Persist a setting
<!-- {: .-snippet} -->

```tsx
import { atomWithStorage } from 'jotai/utils'

const darkAtom = atomWithStorage(
  'dark-mode',
  false,
)

function ThemeToggle() {
  const [dark, setDark] = useAtom(darkAtom)
  return (
    <button onClick={() => setDark(!dark)}>
      {dark ? 'dark' : 'light'}
    </button>
  )
}
```
<!-- {: data-highlight="atomWithStorage("} -->

**Saves every change.** Values JSON-serialize into `localStorage` under the key and sync across tabs via storage events. See [atomWithStorage](https://jotai.org/docs/utilities/storage).

### Read the stored value on load
<!-- {: .-snippet} -->

```ts
const darkAtom = atomWithStorage(
  'dark-mode',
  false,
  undefined,
  { getOnInit: true },
)
```
<!-- {: data-highlight="{ getOnInit: true }"} -->

**Reads storage immediately.** Without `getOnInit`, the first render always shows the initial value and storage applies after mount. See [atomWithStorage](https://jotai.org/docs/utilities/storage).

### Delete the stored value
<!-- {: .-snippet} -->

```tsx
import { RESET } from 'jotai/utils'

function ResetButton() {
  const setDark = useSetAtom(darkAtom)
  return (
    <button onClick={() => setDark(RESET)}>
      Reset
    </button>
  )
}
```
<!-- {: data-highlight="setDark(RESET)"} -->

**Deletes the key.** Setting `RESET` removes the stored item and restores the initial value, instead of persisting the initial value itself. See [atomWithStorage](https://jotai.org/docs/utilities/storage).

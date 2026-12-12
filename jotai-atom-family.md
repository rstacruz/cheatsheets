---
title: How to create per-id atoms with atomFamily in Jotai
link_title: Jotai atom family
subtitle: Atoms per id
logo: { set: icon-park-outline, name: connect }
category: JavaScript frameworks
layout: snippet
parent: /jotai
description: 'Use `atomFamily((id) => atom({ id }))` from `jotai-family` to cache one atom per id, each holding its own value.'
created_at: 2026-12-13
updated: 2026-12-13
last_verified_with: "Jotai 3.1.0, jotai-family 1.1.0."
links:
  - title: atomFamily
    url: https://jotai.org/docs/utilities/family
  - title: Jotai cheatsheet
    url: /jotai
---

## Atom families
<!-- {: .-snippets} -->

### Create a family
<!-- {: .-snippet} -->

```tsx
import { atom } from 'jotai'
import { atomFamily } from 'jotai-family'

const userAtom = atomFamily((id: number) =>
  atom({ id, name: '' }),
)
```
<!-- {: data-highlight="atomFamily("} -->

**Caches one atom per id.** The same id always returns the same atom, so every component reading `userAtom(1)` shares one value. Call `remove(id)` to prune ids you no longer need. See [atomFamily](https://jotai.org/docs/utilities/family).

### Read and update one id
<!-- {: .-snippet} -->

```tsx
function NameField({ id }: { id: number }) {
  const [user, setUser] = useAtom(userAtom(id))
  return (
    <input
      value={user.name}
      onChange={(e) => {
        const name = e.target.value
        setUser((u) => ({ ...u, name }))
      }}
    />
  )
}
```
<!-- {: data-highlight="useAtom(userAtom(id))"} -->

**Updates only that id.** Other ids keep their atoms and values untouched, with no list-wide re-render. See [atom](https://jotai.org/docs/core/atom).

### Compare object params
<!-- {: .-snippet} -->

```ts
import { atomFamily } from 'jotai-family'
import deepEqual from 'fast-deep-equal'

const userByObjectAtom = atomFamily(
  (user: { id: number }) => atom(user),
  deepEqual,
)
```
<!-- {: data-highlight="deepEqual,"} -->

**Compares params deeply.** The default `Object.is` treats each new `{ id: 1 }` object as a different atom, so pass an equality function for object params. See [atomFamily](https://jotai.org/docs/utilities/family).

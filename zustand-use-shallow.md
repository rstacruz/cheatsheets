---
title: How to avoid Zustand re-renders with useShallow
link_title: Zustand useShallow re-renders
subtitle: Select objects without looping
logo: { set: icon-park-outline, name: database-code }
category: JavaScript frameworks
layout: snippet
parent: /zustand
description: 'Wrap object or array selectors with `useShallow` from `zustand/react/shallow` so shallowly equal results stop triggering re-renders.'
last_verified_with: "Zustand 5.1.0."
created_at: 2026-12-13
updated: 2026-12-13
last_verified_at: 2026-12-13
links:
  - title: Prevent re-renders with useShallow
    url: https://zustand.docs.pmnd.rs/learn/guides/prevent-rerenders-with-use-shallow
  - title: Zustand cheatsheet
    url: ./zustand
---

## Avoiding re-renders
<!-- {: .-snippets} -->

### Wrap an object selector
<!-- {: .-snippet} -->

```tsx
import {
  useShallow,
} from 'zustand/react/shallow'

const { bears, fishes } = useBearStore(
  useShallow((state) => ({
    bears: state.bears,
    fishes: state.fishes,
  })),
)
```
<!-- {: data-highlight="useShallow("} -->

**Compares shallowly.** A fresh object each time still counts as unchanged when its fields match. See [useShallow](https://zustand.docs.pmnd.rs/reference/hooks/use-shallow).

### Derive an array in a selector
<!-- {: .-snippet} -->

```tsx
const keys = useBearStore(
  useShallow((state) => Object.keys(state)),
)
```
<!-- {: data-highlight="Object.keys(state)"} -->

**Skips equal arrays.** Derived keys stay stable until a key is added or removed. See [Prevent re-renders with useShallow](https://zustand.docs.pmnd.rs/learn/guides/prevent-rerenders-with-use-shallow).

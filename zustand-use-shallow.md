---
title: How to avoid Zustand re-renders with useShallow
link_title: Stop re-renders with useShallow
subtitle: Prevent unnecessary re-renders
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

### Select multiple fields
<!-- {: .-snippet} -->

```tsx
import {
  useShallow,
} from 'zustand/react/shallow'

const { articles, comments } = useArticleStore(
  useShallow((state) => ({
    articles: state.articles,
    comments: state.comments,
  })),
)
```
<!-- {: data-highlight="useShallow("} -->

**Compares shallowly.** A fresh object each time still counts as unchanged when its fields match. See [useShallow](https://zustand.docs.pmnd.rs/reference/hooks/use-shallow).

### Derive an array in a selector
<!-- {: .-snippet} -->

```tsx
const tags = useArticleStore(
  useShallow((state) =>
    Object.keys(state.tags),
  ),
)
```
<!-- {: data-highlight="Object.keys(state.tags)"} -->

**Skips equal arrays.** The tag list re-renders only when a tag is added or removed, not when a tag's count changes. See [Prevent re-renders with useShallow](https://zustand.docs.pmnd.rs/learn/guides/prevent-rerenders-with-use-shallow).

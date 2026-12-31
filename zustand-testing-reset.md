---
title: How to reset Zustand stores between tests
link_title: Reset Zustand stores in tests
subtitle: Isolate every test case
logo: { set: icon-park-outline, name: database-code }
category: JavaScript frameworks
layout: snippet
parent: /zustand
description: 'Reset the store with `setState(getInitialState(), true)` in `beforeEach` so each Vitest or Jest test starts from the initial state.'
last_verified_with: "Zustand 5.1.0."
created_at: 2026-12-13
updated: 2026-12-13
last_verified_at: 2026-12-13
links:
  - title: Testing
    url: https://zustand.docs.pmnd.rs/learn/guides/testing
  - title: Zustand cheatsheet
    url: ./zustand
---

## Resetting stores
<!-- {: .-snippets} -->

### Reset in beforeEach
<!-- {: .-snippet} -->

```ts
import { useArticleStore } from './store'

beforeEach(() => {
  useArticleStore.setState(
    useArticleStore.getInitialState(),
    true,
  )
})
```
<!-- {: data-highlight="getInitialState()"} -->

**Restores initial state.** The `true` flag replaces state wholesale, actions included. See [Testing](https://zustand.docs.pmnd.rs/learn/guides/testing).

### Seed state and render
<!-- {: .-snippet} -->

```tsx
import {
  render,
  screen,
} from '@testing-library/react'
import { ArticleCounter } from './ArticleCounter'

useArticleStore.setState({ articles: 2 })

render(<ArticleCounter />)

expect(
  screen.getByText('2 articles published'),
).toBeInTheDocument()
```
<!-- {: data-highlight="useArticleStore.setState("} -->

**Seeds then renders.** Set the state a component needs, then assert on the rendered output with Testing Library. See [Testing](https://zustand.docs.pmnd.rs/learn/guides/testing).

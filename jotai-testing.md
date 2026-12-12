---
title: How to test Jotai atoms and components
link_title: Jotai testing
subtitle: Stores in tests
logo: { set: icon-park-outline, name: test-tube }
category: JavaScript frameworks
layout: snippet
parent: /jotai
description: 'Test through the UI with Testing Library, or seed a `createStore()` into `<Provider>` so each test starts isolated.'
created_at: 2026-12-13
updated: 2026-12-13
last_verified_with: "Jotai 3.1.0."
links:
  - title: Testing guide
    url: https://jotai.org/docs/guides/testing
  - title: Jotai cheatsheet
    url: /jotai
---

## Testing Jotai code
<!-- {: .-snippets} -->

### Test through the UI
<!-- {: .-snippet} -->

```tsx
import { Provider } from 'jotai'
import {
  fireEvent,
  render,
  screen,
} from '@testing-library/react'

test('increments on click', () => {
  render(
    <Provider>
      <Counter />
    </Provider>,
  )
  const button = screen.getByRole('button')
  fireEvent.click(button)
  expect(button).toHaveTextContent('Count: 1')
})
```
<!-- {: data-highlight="fireEvent.click("} -->

**Asserts what users see.** Fire the click and assert on the DOM; atom internals stay free to change under the test. See [testing guide](https://jotai.org/docs/guides/testing).

### Seed a store
<!-- {: .-snippet} -->

```tsx
import { createStore, Provider } from 'jotai'

test('starts at 100', () => {
  const store = createStore()
  store.set(countAtom, 100)

  render(
    <Provider store={store}>
      <Counter />
    </Provider>,
  )

  expect(screen.getByRole('button'))
    .toHaveTextContent('Count: 100')
})
```
<!-- {: data-highlight="store.set(countAtom, 100)"} -->

**Starts from exact state.** A fresh store per test also stops the shared default store leaking values between tests. See [testing guide](https://jotai.org/docs/guides/testing).

### Test logic without React
<!-- {: .-snippet} -->

```ts
import { createStore } from 'jotai/vanilla'

test('doubles the count', () => {
  const store = createStore()
  store.set(countAtom, 21)
  expect(store.get(doubledAtom)).toBe(42)
})
```
<!-- {: data-highlight="store.get("} -->

**Skips the DOM entirely.** A vanilla store exercises derived and write logic fast, with no rendering or async queries. See [testing guide](https://jotai.org/docs/guides/testing).

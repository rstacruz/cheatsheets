---
title: How to use Angular signals
link_title: Angular signals
subtitle: Signals, computed, and effects
logo: { src: /assets/logos/angular.svg }
category: JavaScript frameworks
layout: snippet
parent: /angular
description: 'Call `signal(0)` for writable state, derive values with `computed()`, and use `effect()` to sync state to imperative APIs.'
last_verified_with: "Angular 22.3."
created_at: 2026-12-18
updated: 2026-12-18
last_verified_at: 2026-12-18
links:
  - title: Signals
    url: https://angular.dev/guide/signals
  - title: Angular cheatsheet
    url: ./angular
---

## Signals
<!-- {: .-snippets} -->

### Create and update
<!-- {: .-snippet} -->

```ts
import { signal } from '@angular/core'

const count = signal(0)

count.set(3)
count.update((n) => n + 1)
console.log(count()) // 4
```
<!-- {: data-highlight="signal(0); count.set(3); count.update((n) => n + 1)"} -->

**Creates writable state.** Call the signal to read it; use `.set()` for a new value and `.update()` for the previous one. See [Signals](https://angular.dev/guide/signals).

### Derive with computed
<!-- {: .-snippet} -->

```ts
import {
  computed, signal,
} from '@angular/core'

const first = signal('Ada')
const last = signal('Lovelace')
const full = computed(
  () => `${first()} ${last()}`,
)
```
<!-- {: data-highlight="computed("} -->

**Memoizes derived state.** Computed signals are lazy and recompute only when a tracked dependency changes. See [Computed](https://angular.dev/api/core/computed).

### Sync with an effect
<!-- {: .-snippet} -->

```ts
import {
  Component, effect, signal,
} from '@angular/core'

@Component({
  selector: 'app-counter',
  template: `{{ count() }}`,
})
export class Counter {
  count = signal(0)

  constructor() {
    effect((onCleanup) => {
      const value = this.count()
      const timer = setTimeout(
        () => console.log(value),
        500,
      )
      onCleanup(() => clearTimeout(timer))
    })
  }
}
```
<!-- {: data-highlight="effect((onCleanup)"} -->

**Runs for side effects.** Create effects in an injection context such as a constructor; `onCleanup` runs before reruns and on destroy. See [Effects](https://angular.dev/guide/signals/effect).

### Reset linked state
<!-- {: .-snippet} -->

```ts
import {
  linkedSignal, signal,
} from '@angular/core'

const options = signal(['Ground', 'Air'])
const selected = linkedSignal(() =>
  options()[0])

selected.set('Air')
options.set(['Sea'])
console.log(selected()) // 'Sea'
```
<!-- {: data-highlight="linkedSignal("} -->

**Tracks a source signal.** It resets whenever the source changes, yet `.set()` and `.update()` still work. See [linkedSignal](https://angular.dev/guide/signals/linked-signal).

---
title: How to test stateful code with fast-check
link_title: Stateful tests with fast-check
subtitle: Model-based testing with commands
category: JavaScript testing
layout: snippet
parent: /fast-check
description: "Model state as `fc.commands([...])` and run it with `fc.modelRun(setup, cmds)`; fast-check shrinks failing action sequences."
created_at: 2026-12-30
updated: 2026-12-31
last_verified_with: "fast-check 5.0.1."
links:
  - title: Model-based testing guide
    url: https://fast-check.dev/docs/guides/model-based-testing/
  - title: commands()
    url: https://fast-check.dev/docs/api/functions/commands/
  - title: modelRun()
    url: https://fast-check.dev/docs/api/functions/modelRun/
---

## Model-based tests
<!-- {: .-snippets} -->

### Define commands
<!-- {: .-snippet} -->

```js
class AddItem {
  constructor(sku) { this.sku = sku }
  check = (m) => !m.has(this.sku)
  run(m, cart) {
    cart.add(this.sku)
    m.add(this.sku)
  }
  toString = () => `add ${this.sku}`
}

class RemoveItem {
  constructor(sku) { this.sku = sku }
  check = (m) => m.has(this.sku)
  run(m, cart) {
    cart.remove(this.sku)
    m.delete(this.sku)
  }
  toString = () => `remove ${this.sku}`
}

class CheckSize {
  check = () => true
  run(m, cart) {
    if (cart.size !== m.size) {
      throw new Error(`expected ${m.size}`)
    }
  }
  toString = () => 'check size'
}
```
<!-- {: data-highlight="run(m, cart)"} -->

**Each command checks and runs.** `check(model)` gates execution; `run(model, real)` updates both sides and asserts. See [Commands](https://fast-check.dev/docs/guides/model-based-testing/#define-the-commands).

### Generate command sequences
<!-- {: .-snippet} -->

```js
const sku = fc.constantFrom('sku-1', 'sku-2')
const cmds = fc.commands([
  sku.map((s) => new AddItem(s)),
  sku.map((s) => new RemoveItem(s)),
  fc.constant(new CheckSize())
])
```
<!-- {: data-highlight="fc.commands("} -->

**Wraps commands as an arbitrary.** `check` gates each command at execution time; `commands` shrinks failing sequences better than `fc.array`. See [commands()](https://fast-check.dev/docs/api/functions/commands/).

### Run against real state
<!-- {: .-snippet} -->

```js
class Cart {
  items = new Set()
  add(sku) { this.items.add(sku) }
  remove(sku) { this.items.delete(sku) }
  get size() { return this.items.size }
}

await fc.assert(
  fc.property(cmds, (cmds) => {
    const setup = () => ({
      model: new Set(),
      real: new Cart()
    })
    fc.modelRun(setup, cmds)
  })
)
```
<!-- {: data-highlight="fc.modelRun("} -->

**Creates fresh state per run.** `setup` returns a model and real system; reusing objects leaks state between runs. See [modelRun()](https://fast-check.dev/docs/api/functions/modelRun/).

### Replay commands
<!-- {: .-snippet} -->

```js
const cmds = fc.commands(
  [
    fc.constant(new AddItem('sku-2')),
    fc.constant(new RemoveItem('sku-2')),
    fc.constant(new CheckSize())
  ],
  { replayPath: 'G:B' }
)

await fc.assert(
  fc.property(cmds, (cmds) => {
    fc.modelRun(setup, cmds)
  }),
  { seed: -549337324, path: '7:2' }
)
```
<!-- {: data-highlight="replayPath"} -->

**Replays the executed subset.** `replayPath` belongs to `fc.commands`; pass `seed` and `path` to `fc.assert` too. See [Replay model-based tests](https://fast-check.dev/docs/guides/model-based-testing/#replay-model-based-tests).

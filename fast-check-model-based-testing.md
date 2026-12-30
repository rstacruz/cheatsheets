---
title: How to test stateful code with fast-check
link_title: Stateful tests with fast-check
subtitle: Model-based testing with commands
category: JavaScript testing
layout: snippet
parent: /fast-check
description: "Model state as `fc.commands([...])` and run it with `fc.modelRun(setup, cmds)`; fast-check shrinks failing action sequences."
created_at: 2026-12-30
updated: 2026-12-30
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
class Push {
  constructor(v) { this.v = v }
  check = () => true
  run(m, r) { r.push(this.v); m.length++ }
  toString = () => `push(${this.v})`
}

class Pop {
  check = (m) => m.length > 0
  run(m, r) { r.pop(); m.length-- }
  toString = () => 'pop'
}

class Size {
  check = () => true
  run(m, r) {
    if (r.length !== m.length) {
      throw new Error(`expected ${m.length}`)
    }
  }
  toString = () => 'size'
}
```
<!-- {: data-highlight="run(m, r)"} -->

**Each command checks and runs.** `check(model)` gates execution; `run(model, real)` updates both sides and asserts. See [Commands](https://fast-check.dev/docs/guides/model-based-testing/#define-the-commands).

### Generate command sequences
<!-- {: .-snippet} -->

```js
const cmds = fc.commands([
  fc.nat().map((v) => new Push(v)),
  fc.constant(new Pop()),
  fc.constant(new Size())
])
```
<!-- {: data-highlight="fc.commands("} -->

**Wraps commands as an arbitrary.** `check` gates each command at execution time; `commands` shrinks failing sequences better than `fc.array`. See [commands()](https://fast-check.dev/docs/api/functions/commands/).

### Run against real state
<!-- {: .-snippet} -->

```js
class List {
  data = []
  push(v) { this.data.push(v) }
  pop() { return this.data.pop() }
  get length() { return this.data.length }
}

await fc.assert(
  fc.property(cmds, (cmds) => {
    const setup = () => ({
      model: { length: 0 },
      real: new List()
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
  [fc.constant(new Pop())],
  { replayPath: 'AG:B' }
)
```
<!-- {: data-highlight="replayPath"} -->

**Replays the executed subset.** `replayPath` belongs to `fc.commands`; pass `seed` and `path` to `fc.assert` too. See [Replay model-based tests](https://fast-check.dev/docs/guides/model-based-testing/#replay-model-based-tests).

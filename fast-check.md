---
title: fast-check
seo_title: fast-check cheatsheet — property-based testing
description: "fast-check reference: properties, arbitraries, shrinking, seed replay, async tests, model-based testing and Vitest integration."
subtitle: Property-based testing library
logo: { set: icon-park-outline, name: shuffle }
category: JavaScript testing
tier: t2
fragments:
  - "fc.assert("
  - "fc.property("
  - "fc.string()"
  - "fc.integer()"
  - "fc.array()"
  - "fc.record({"
  - "fc.oneof("
  - "fc.constantFrom("
  - "fc.tuple("
  - "fc.dictionary("
  - "fc.pre("
  - ".filter("
  - ".map("
  - ".chain("
  - "examples: ["
  - "seed: 42"
  - "numRuns: 1000"
  - "fc.sample("
  - "fc.modelRun("
  - "fc.commands("
keywords:
  - fast-check
  - property-based testing
  - fc.assert
  - fc.property
  - fast-check vitest
  - shrinking
created_at: 2026-12-30
updated: 2026-12-31
last_verified_at: 2026-12-31
last_verified_with: "fast-check 5.0.1, Node 26.15.1."
intro: |
  [fast-check](https://fast-check.dev/) generates inputs and shrinks failures for property-based tests in JavaScript and TypeScript.
links:
  - title: fast-check documentation
    url: https://fast-check.dev/docs/get-started/
  - title: API reference
    url: https://fast-check.dev/docs/api/
  - title: GitHub repository
    url: https://github.com/dubzzz/fast-check
  - title: Migration guide (v4 to v5)
    url: https://fast-check.dev/docs/migration-guide/from-4.x-to-5.x/
---

## Getting started

### Install

```bash
npm install --save-dev fast-check
```

fast-check 5 is ESM-only and requires Node 22.12.0 or later.

See: [Getting started](https://fast-check.dev/docs/get-started/)

### First property

```js
import * as fc from 'fast-check'

const clampPercent = (n) =>
  Math.min(100, Math.max(0, n))

await fc.assert(
  fc.property(fc.integer(), (n) => {
    const pct = clampPercent(n)
    return pct >= 0 && pct <= 100
  })
)
```
<!-- {: data-highlight="fc.assert("} -->

`fc.property` takes arbitraries (generators that shrink failing inputs) plus a predicate; `await fc.assert()` runs it and throws on failure.

See: [assert()](https://fast-check.dev/docs/api/functions/assert/)

### Read a failure

![fast-check shrinks a failing coupon stack to the minimal counterexample](/assets/illustrations/fast-check-shrink.svg "Shrinking drops irrelevant coupons and values until only the failing coupon remains.")
<!-- {: .-figure } -->

```text
Property failed after 1 tests
{ seed: 42, path: "0:2:0:0:0:0:0", endOnFailure: true }
Counterexample: [[51]]
Shrunk 6 time(s)

Hint: Increase the verbosity level to see more details about the run
```
<!-- {: data-highlight="Counterexample"} -->

`Counterexample` is the shrunk input; `seed` and `path` reproduce it. The thrown error's `cause` holds the predicate error.

See: [Read test reports](https://fast-check.dev/docs/get-started/quick-start/read-test-reports/)

### Replay a failure

```js
await fc.assert(property, {
  seed: 42,
  path: '0:2:0:0:0:0:0'
})
```
<!-- {: data-highlight="seed; path"} -->

Pass `seed` to rerun the same random sequence, or add `path` to jump straight to the shrunk counterexample.

See: [Read test reports](https://fast-check.dev/docs/get-started/quick-start/read-test-reports/#how-to-re-run)

### Run options

```js
await fc.assert(property, {
  numRuns: 1000,
  seed: 42,
  verbose: 2
})
```
<!-- {: data-highlight="numRuns; verbose"} -->

`numRuns` sets how many cases run; `seed` fixes the random sequence; `verbose: 2` prints the execution tree.

See: [Parameters](https://fast-check.dev/docs/api/interfaces/Parameters/)

## Properties
<!-- {: .-three-column} -->

### Assertions in predicates

```js
const formatPrice = (cents) =>
  `$${(cents / 100).toFixed(2)}`

await fc.assert(
  fc.property(fc.nat(), (cents) => {
    expect(formatPrice(cents)).toMatch(
      /^\$\d+\.\d{2}$/
    )
  })
)
```
<!-- {: data-highlight="expect("} -->

Throw with `expect` or return `false` to fail; return `true` or `undefined` to pass.

See: [Properties](https://fast-check.dev/docs/reference/properties/)

### Preconditions with fc.pre

```js
await fc.assert(
  fc.property(
    fc.nat({ max: 1_000 }),
    fc.nat({ max: 200 }),
    (balance, amount) => {
      fc.pre(amount <= balance)
      const left = balance - amount
      return left >= 0
    }
  )
)
```
<!-- {: data-highlight="fc.pre("} -->

`fc.pre()` discards inputs that fail the condition; prefer constraints like `maxLength` when they express it.

See: [Properties](https://fast-check.dev/docs/reference/properties/)

### Custom examples

```js
const normalizeEmail = (s) =>
  s.trim().toLowerCase()

const prop = fc.property(
  fc.string(),
  (email) => {
    const clean = normalizeEmail(email)
    expect(normalizeEmail(clean))
      .toBe(clean)
  }
)

await fc.assert(prop, {
  examples: [
    ['  Ada@Example.com  '],
    ['USER@EXAMPLE.COM']
  ]
})
```
<!-- {: data-highlight="examples"} -->

`examples` runs fixed cases before random ones; they count toward `numRuns` and shrink if they fail.

See: [User definable values](https://fast-check.dev/docs/reference/configuration/user-definable-values/)

## Arbitraries
<!-- {: .-three-column} -->

### Primitives

```js
fc.integer({ min: 0, max: 10 })
fc.nat({ max: 100 })
fc.float({ noNaN: true })
fc.boolean()
fc.string({ maxLength: 20 })
fc.date()
fc.bigInt()
```

`fc.integer` includes both bounds; `fc.nat` starts at zero.

See: [Number](https://fast-check.dev/docs/reference/arbitraries/primitives/number/), [String](https://fast-check.dev/docs/reference/arbitraries/primitives/string/), [Date](https://fast-check.dev/docs/reference/arbitraries/primitives/date/), [BigInt](https://fast-check.dev/docs/reference/arbitraries/primitives/bigint/)

### Strings

```js
fc.string({ minLength: 1, maxLength: 8 })
fc.string({ unit: 'grapheme' })
fc.string({ unit: 'binary' })
fc.stringMatching(/^[a-z]+$/)
```
<!-- {: data-highlight="unit: 'grapheme'; unit: 'binary'; stringMatching("} -->

`grapheme` keeps emoji and accents intact; `binary` generates raw code points; `stringMatching` follows a regex.

See: [String](https://fast-check.dev/docs/reference/arbitraries/primitives/string/)

### Arrays

```js
fc.array(
  fc.integer({ min: 1, max: 100 }),
  { maxLength: 5 }
)
fc.uniqueArray(fc.uuid(), {
  maxLength: 10
})
fc.array(
  fc.record({
    sku: fc.string(),
    qty: fc.integer({ min: 1, max: 5 })
  }),
  { minLength: 1, size: 'large' }
)
```
<!-- {: data-highlight="fc.array("} -->

Lengths follow `size` (`small` by default); `uniqueArray` keeps values distinct.

See: [Array](https://fast-check.dev/docs/reference/arbitraries/composites/array/)

### Tuples and sets

```js
fc.tuple(
  fc.domain(),
  fc.integer({ min: 1, max: 65535 })
)
fc.set(fc.uuid())
```
<!-- {: data-highlight="fc.tuple(; fc.set("} -->

`fc.set` dedupes like a JS `Set` (`NaN` matches itself); `fc.tuple` keeps position types fixed.

See: [Tuple](https://fast-check.dev/docs/reference/arbitraries/composites/array/#tuple), [Set](https://fast-check.dev/docs/reference/arbitraries/composites/object/#set)

### Objects

```js
const user = fc.record(
  {
    id: fc.uuid({ version: 4 }),
    email: fc.emailAddress(),
    name: fc.string({ minLength: 1 }),
    tags: fc.array(fc.string())
  },
  {
    requiredKeys: ['id', 'email'],
    noNullPrototype: true
  }
)
```
<!-- {: data-highlight="fc.record("} -->

`requiredKeys` marks fields that cannot be omitted; `noNullPrototype` gives records a normal `Object.prototype` instead of a null prototype.

See: [record()](https://fast-check.dev/docs/api/functions/record/)

### Choose one

```js
fc.oneof(fc.emailAddress(), fc.uuid())
fc.option(fc.string({ minLength: 1 }), {
  nil: undefined
})
fc.constantFrom(
  'pending',
  'paid',
  'shipped'
)
fc.constant('guest')
```
<!-- {: data-highlight="fc.oneof(; fc.option(; fc.constantFrom("} -->

`oneof` picks a branch; `option` adds nil with probability 1/6; `constantFrom` shrinks to its first value.

See: [Combiners](https://fast-check.dev/docs/reference/arbitraries/combiners/any/), [constantFrom](https://fast-check.dev/docs/reference/arbitraries/combiners/constant/#constantfrom)

### Fake data

```js
fc.uuid()
fc.emailAddress()
fc.webUrl()
fc.ipV4()
fc.domain()
fc.jsonValue()
```

Use them for format-specific branches; use primitives for pure invariants.

See: [Identifier](https://fast-check.dev/docs/reference/arbitraries/fake-data/identifier/), [Internet](https://fast-check.dev/docs/reference/arbitraries/fake-data/internet/)

## Combiners
<!-- {: .-three-column} -->

### Map values

```js
const orderId = fc
  .integer({ min: 1000, max: 9999 })
  .map(
    (n) => `order-${n}`,
    (s) => Number(s.split('-')[1])
  )
```
<!-- {: data-highlight=".map("} -->

The second callback unmaps a value so entries passed via `examples` shrink too.

See: [.map](https://fast-check.dev/docs/reference/arbitraries/combiners/any/#map)

### Chain values

```js
const priceRange = fc.nat({ max: 500 })
  .chain((max) =>
    fc.tuple(
      fc.integer({ min: 0, max }),
      fc.constant(max)
    )
  )
```
<!-- {: data-highlight=".chain("} -->

`chain` builds the next arbitrary from the previous value; shrinking can be less thorough.

See: [.chain](https://fast-check.dev/docs/reference/arbitraries/combiners/any/#chain)

### Filter values

```js
const isBusinessDay = (date) => {
  const day = date.getUTCDay()
  return day > 0 && day < 6
}

const weekday = fc
  .date()
  .filter(isBusinessDay)

await fc.assert(
  fc.property(weekday, (date) => {
    expect(isBusinessDay(date)).toBe(true)
  })
)
```
<!-- {: data-highlight=".filter("} -->

Prefer built-in constraints; filters reject values and can exhaust `maxSkipsPerRun`.

See: [.filter](https://fast-check.dev/docs/reference/arbitraries/combiners/any/#filter)

### Recursive with letrec

```js
const thread = fc.letrec((tie) => ({
  comment: fc.record({
    author: fc.emailAddress(),
    body: fc.string(),
    replies: fc.array(tie('comment'), {
      maxLength: 2
    })
  })
})).comment
```
<!-- {: data-highlight="fc.letrec("} -->

`letrec` builds recursive arbitraries; `tie('comment')` refers back to the record.

See: [Recursive structures](https://fast-check.dev/docs/reference/arbitraries/combiners/recursive-structure/)

## Async and hooks
<!-- {: .-three-column} -->

### Async predicates

```js
await fc.assert(
  fc.property(
    fc.emailAddress(),
    async (email) => {
      const id = await users.create(email)
      const found = await users.get(id)
      expect(found.email).toBe(email)
    }
  )
)
```
<!-- {: data-highlight="async"} -->

`fc.property` accepts sync and async predicates; `await fc.assert()` is required in v5.

See: [Properties](https://fast-check.dev/docs/reference/properties/)

### Setup and teardown

```js
await fc.assert(property, {
  plugins: [
    fc.beforeEach(() => db.reset()),
    fc.afterEach(() => db.close())
  ]
})
```
<!-- {: data-highlight="fc.beforeEach(; fc.afterEach("} -->

Hooks run around every predicate, including during shrinking; `beforeEach` may return cleanup.

See: [Life-cycle plugins](https://fast-check.dev/docs/reference/configuration/plugins/life-cycle/)

### Time limits

```js
await fc.assert(property, {
  plugins: [fc.timeout(5_000)]
})
```
<!-- {: data-highlight="fc.timeout("} -->

`fc.timeout` fails runs slower than the limit; `fc.interruptAfterTimeLimit` stops the run at a deadline, and interrupted properties pass unless `failOnInterrupt` is set.

See: [Time limits](https://fast-check.dev/docs/reference/configuration/plugins/time-limits/)

### Global settings

```js
import * as fc from 'fast-check'

fc.configureGlobal({ numRuns: 100 })
```
<!-- {: data-highlight="fc.configureGlobal("} -->

Call once in a setup file. It replaces all global settings; spread `readConfigureGlobal()` to merge.

See: [Global settings](https://fast-check.dev/docs/reference/configuration/global-settings/)

## Runners and model testing
<!-- {: .-three-column} -->

### Sample values

```js
const statuses = await fc.sample(
  fc.constantFrom(
    'pending',
    'paid',
    'shipped'
  ),
  { numRuns: 3, seed: 42 }
)
// [ 'paid', 'shipped', 'paid' ]
```
<!-- {: data-highlight="fc.sample("} -->

`sample` is async in v5 and returns generated values; give it a property to run its predicate too.

See: [sample()](https://fast-check.dev/docs/api/functions/sample/)

### Statistics

```js
const statuses = fc.constantFrom(
  'pending',
  'paid',
  'shipped'
)
const stats = await fc.statistics(
  statuses,
  (status) => status,
  { numRuns: 100, seed: 42 }
)
fc.logStatistics(stats)
// paid.....37.00%
// shipped..32.00%
// pending..31.00%
```
<!-- {: data-highlight="fc.statistics("} -->

`statistics` returns a `counts` map and `numValues`; `logStatistics` prints percentages.

See: [statistics()](https://fast-check.dev/docs/api/functions/statistics/)

### Model-based testing

```js
const sku = fc.constantFrom(
  'sku-1',
  'sku-2'
)
const cmds = fc.commands([
  sku.map((s) => new AddItem(s)),
  sku.map((s) => new RemoveItem(s)),
  fc.constant(new CheckSize())
])

const setup = () => ({
  model: new Set(),
  real: new Cart()
})

await fc.assert(
  fc.property(cmds, (cmds) => {
    fc.modelRun(setup, cmds)
  })
)
```
<!-- {: data-highlight="fc.commands(; fc.modelRun("} -->

Each command implements `check(model)`, `run(model, real)` and `toString()`; `commands` shrinks failing action sequences.

See: [Model-based testing](https://fast-check.dev/docs/guides/model-based-testing/)

### Vitest integration

```js
import { test } from '@fast-check/vitest'
import * as fc from 'fast-check'
import { expect } from 'vitest'

test.prop([fc.jsonValue()])(
  'JSON round-trip',
  (value) => {
    const copy = JSON.parse(
      JSON.stringify(value)
    )
    expect(copy).toEqual(value)
  }
)
```
<!-- {: data-highlight="test.prop("} -->

Import `test` from `@fast-check/vitest`; `test.prop` runs the body as a property. In a plain `test`, destructure `g` from the context to generate one value.

See: [Vitest integration](https://fast-check.dev/docs/get-started/setting-up-your-test-environment/property-based-testing-with-vitest/)

## Upgrading

### Upgrading from v4

| Area | v5 change |
| --- | --- |
| Running | `fc.assert` always returns a Promise; `await` it. |
| Async | `fc.property` accepts async predicates; `fc.asyncProperty` is deprecated. |
| Hooks | Use `fc.beforeEach()` and `fc.afterEach()` plugins. |
| Sampling | `fc.sample` and `fc.statistics` are async; pass options as an object. |
| Checking | `fc.check` is removed; use `fc.assert`. |
| Module | ESM only; requires Node 22.12.0 or later. |
<!-- {: .-headers} -->

The codemod covers most renames; see Upgrade steps below.

See: [Migration guide](https://fast-check.dev/docs/migration-guide/from-4.x-to-5.x/)

### Upgrade steps

#### Install

```bash
npm install --save-dev fast-check@5
```
<!-- {: data-highlight="fast-check@5"} -->

#### Codemod

```bash
npx @fast-check/codemod@latest v5/minimal .
```

Run the codemod after installing v5; it applies the required renames.

See: [Quick migration path](https://fast-check.dev/docs/migration-guide/from-4.x-to-5.x/#quick-migration-path)

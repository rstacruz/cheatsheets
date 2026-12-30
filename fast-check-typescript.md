---
title: How to type fast-check arbitraries in TypeScript
link_title: Type fast-check arbitraries
subtitle: Arbitrary types and inference
category: JavaScript testing
layout: snippet
parent: /fast-check
description: "Annotate custom generators as `fc.Arbitrary<T>`; `fc.record` and `fc.property` infer value types from the arbitraries you pass."
created_at: 2026-12-30
updated: 2026-12-31
last_verified_with: "fast-check 5.0.1, TypeScript 7.1.2."
links:
  - title: API reference
    url: https://fast-check.dev/docs/api/
  - title: Arbitraries
    url: https://fast-check.dev/docs/reference/arbitraries/
---

## TypeScript types
<!-- {: .-snippets} -->

### Annotate an arbitrary
<!-- {: .-snippet} -->

```ts
interface User {
  id: string
  email: string
  name: string
}

const user: fc.Arbitrary<User> = fc.record({
  id: fc.uuid(),
  email: fc.emailAddress(),
  name: fc.string({ minLength: 1 })
})
```
<!-- {: data-highlight="fc.Arbitrary<User>"} -->

**Types a reusable generator.** `fc.Arbitrary<T>` is the generator type; `fc.record` checks keys match. See [Arbitrary](https://fast-check.dev/docs/api/classes/Arbitrary/).

### Infer property arguments
<!-- {: .-snippet} -->

```ts
const formatPrice = (
  cents: number,
  currency: string
) =>
  `${currency} ${(cents / 100).toFixed(2)}`

await fc.assert(
  fc.property(
    fc.nat({ max: 100_000 }),
    fc.constantFrom('USD', 'EUR'),
    (cents, currency) => {
      const amount: number = cents
      const code: string = currency
      expect(formatPrice(amount, code))
        .toContain(code)
    }
  )
)
```
<!-- {: data-highlight="fc.property("} -->

**Arguments follow the arbitraries.** The callback receives `number` and a currency union without annotations. See [property()](https://fast-check.dev/docs/api/functions/property/).

### Type sampled values
<!-- {: .-snippet} -->

```ts
const users: User[] = await fc.sample(
  user,
  { numRuns: 3 }
)
```
<!-- {: data-highlight="User[]"} -->

**`sample` returns typed arrays.** Awaiting `fc.sample(user)` gives `User[]`; no cast is needed. See [sample()](https://fast-check.dev/docs/api/functions/sample/).

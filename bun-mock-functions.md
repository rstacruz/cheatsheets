---
title: How to mock functions and modules in Bun tests
link_title: Mock functions and modules
subtitle: Bun test mocking API
description: 'Use `mock(() => 42)` for controlled functions, `spyOn()` to watch real methods, and `mock.module()` to replace imports in Bun tests.'
layout: snippet
parent: /bun
category: Node.js
logo: { src: /assets/logos/bun.svg }
created_at: 2026-12-03
updated: 2026-12-03
last_verified_at: 2026-12-03
last_verified_with: "Bun 1.4.5."
links:
  - title: Mocks
    url: https://bun.com/docs/test/mocks
  - title: Bun cheatsheet
    url: /bun
---

## Mock in tests
<!-- {: .-snippets} -->

### Create a mock
<!-- {: .-snippet} -->

```ts
import { expect, mock, test } from "bun:test";

const double = mock((x: number) => x * 2);

test("double", () => {
  expect(double(3)).toBe(6);
  expect(double).toHaveBeenCalledTimes(1);
});
```
<!-- {: data-highlight="mock("} -->

**Creates a controlled function.** Mock assertions check calls without invoking the original dependency. See [function mocks](https://bun.com/docs/test/mocks#basic-function-mocks).

### Change return values
<!-- {: .-snippet} -->

```ts
import { expect, mock, test } from "bun:test";

test("return values", () => {
  const next = mock(() => "default");
  next.mockReturnValueOnce("first");
  expect([next(), next(), next()]).toEqual([
    "first", "default", "default",
  ]);
});
```
<!-- {: data-highlight="mockReturnValueOnce"} -->

**Overrides one call.** `mockReturnValueOnce` applies to the next call; `mockReturnValue` sets the default for later calls. See [dynamic implementations](https://bun.com/docs/test/mocks#practical-examples).

### Inspect calls
<!-- {: .-snippet} -->

```ts
import { expect, mock, test } from "bun:test";

test("call history", () => {
  const double = mock((x: number) => x * 2);
  double(4);
  double(5);

  expect(double.mock.calls).toEqual([[4], [5]]);
  expect(double.mock.lastCall).toEqual([5]);
});
```
<!-- {: data-highlight="mock.calls; mock.lastCall"} -->

**Records each call.** `mock.calls` holds argument arrays and `mock.lastCall` holds the latest one. See [mock properties](https://bun.com/docs/test/mocks#mock-function-properties).

### Spy on a method
<!-- {: .-snippet} -->

```ts
import { expect, spyOn, test } from "bun:test";

const greeter = {
  greet: (name: string) => `Hello, ${name}`,
};

test("spy", () => {
  const spy = spyOn(greeter, "greet");
  expect(greeter.greet("Bun"))
    .toBe("Hello, Bun");
  expect(spy).toHaveBeenCalledWith("Bun");
  spy.mockRestore();
});
```
<!-- {: data-highlight="spyOn("} -->

**Tracks real calls.** A spy keeps the original implementation until you replace it; `mockRestore()` removes the spy. See [spies](https://bun.com/docs/test/mocks#spies-with-spyon).

### Mock a module
<!-- {: .-snippet} -->

```ts
import { expect, mock, test } from "bun:test";

mock.module("./math.ts", () => ({
  add: mock(() => 42),
}));

test("mocked import", async () => {
  const { add } = await import("./math.ts");
  expect(add(1, 2)).toBe(42);
});
```
<!-- {: data-highlight="mock.module("} -->

**Replaces an import.** The factory supplies the module's exports to later `import()` and `require()` calls. See [module mocks](https://bun.com/docs/test/mocks#module-mocks-with-mockmodule).

### Override an import
<!-- {: .-snippet} -->

```ts
import { expect, mock, test } from "bun:test";
import { add } from "./math.ts";

test("updated import", () => {
  mock.module("./math.ts", () => ({
    add: mock(() => 42),
  }));
  expect(add(1, 2)).toBe(42);
});
```

**Updates live bindings.** Calling `mock.module()` after an import changes what existing importers see. See [already imported modules](https://bun.com/docs/test/mocks#overriding-already-imported-modules).

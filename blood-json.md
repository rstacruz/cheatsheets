---
title: How to encode and decode JSON in Blood
link_title: Encode and decode JSON
subtitle: Typed JSON with derives
logo: { src: /assets/logos/blood.svg }
category: C-like
layout: snippet
parent: /blood
description: "Derive `std.Json` on a struct, then call `std.json.encode(u)` and `std.json.decode<User>(text)` to convert between a value and JSON text."
last_verified_with: "Blood 0.0.19."
created_at: 2026-12-23
updated: 2026-12-23
links:
  - title: JSON source
    url: https://github.com/anomalyco/blood/blob/dev/std/json.blood
  - title: Language guide
    url: https://github.com/anomalyco/blood/blob/dev/docs/guide/language.md
---

## Typed JSON
<!-- {: .-snippets} -->

### Encode a struct
<!-- {: .-snippet} -->

#### encode_tests.blood

```blood
@derive(std.Json)
pub struct User { id: i64, name: str = "Ada" }

test "encodes a user" {
    let u = User { id: 42 }
    let text = std.json.encode(u)
    assert text == "{\"id\":42,\"name\":\"Ada\"}"
}
```
<!-- {: data-highlight="std.json.encode(u)"} -->

**Writes a JSON object.** `@derive(std.Json)` emits fields by name; `std.json.encode` returns compact JSON text. See [JSON source](https://github.com/anomalyco/blood/blob/dev/std/json.blood).

### Decode into a struct
<!-- {: .-snippet} -->

#### decode_tests.blood

```blood
@derive(std.Json)
pub struct User { id: i64, name: str = "Ada" }

test "decodes a user" {
    let text = "{\"id\":7,\"name\":\"Bo\"}"
    let u: User = std.json.decode<User>(text)?
    assert u.name == "Bo"
}
```
<!-- {: data-highlight="std.json.decode<User>"} -->

**Reads JSON into a value.** `std.json.decode<User>` validates the text and fails `std.json.Bad` on malformed input or a wrong field type; `?` propagates the failure. See [JSON source](https://github.com/anomalyco/blood/blob/dev/std/json.blood).

### Skip unknown keys
<!-- {: .-snippet} -->

#### skip_tests.blood

```blood
@derive(std.Json)
pub struct User { id: i64, name: str = "Ada" }

test "skips unknown keys" {
    let text = "{\"id\":7,\"x\":1}"
    let u: User = std.json.decode<User>(text)?
    assert u.id == 7
    assert u.name == "Ada"
}
```

**Skips unknown keys.** Unknown JSON keys are ignored, and a missing field uses its declared default. See [JSON source](https://github.com/anomalyco/blood/blob/dev/std/json.blood).

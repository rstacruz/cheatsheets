---
title: How to decode JSON into a class in Dart
link_title: Decode JSON in Dart
subtitle: Typed models with dart:convert
logo: { src: /assets/logos/dart.svg }
category: C-like
layout: snippet
parent: /dart
description: 'Decode with `jsonDecode`, cast fields in a `fromJson` factory, and encode with `jsonEncode(item.toJson())` for a round trip.'
last_verified_with: "Dart 3.14.3."
created_at: 2026-12-12
updated: 2026-12-12
last_verified_at: 2026-12-12
links:
  - title: JSON support
    url: https://dart.dev/guides/json
  - title: jsonDecode
    url: https://api.dart.dev/stable/dart-convert/jsonDecode.html
  - title: Dart cheatsheet
    url: ./dart
---

## JSON decoding
<!-- {: .-snippets} -->

### Decode into a typed class
<!-- {: .-snippet} -->

```dart
import 'dart:convert';

class Item {
  final String name;
  final int price;

  Item({required this.name,
    required this.price});

  factory Item.fromJson(
    Map<String, dynamic> json,
  ) =>
      Item(
        name: json['name'] as String,
        price: json['price'] as int,
      );
}

final decoded = jsonDecode(
  '{"name":"pen","price":3}',
);
final item =
    Item.fromJson(decoded);
```

**Casts fields explicitly.** `jsonDecode` returns `dynamic` maps; a `fromJson` factory turns them into typed objects. See [JSON support](https://dart.dev/guides/json).

### Encode back to JSON
<!-- {: .-snippet} -->

#### In the class

```dart
class Item {
  final String name;
  final int price;

  Item({required this.name,
    required this.price});

  Map<String, dynamic> toJson() => {
        'name': name,
        'price': price,
      };
}
```

#### Encode it

```dart
final item =
    Item(name: 'pen', price: 3);

final text =
    jsonEncode(item.toJson());
// {"name":"pen","price":3}
```

**Serializes with toJson.** The method lives on `Item`; `jsonEncode` turns its map into the JSON string. See [jsonEncode](https://api.dart.dev/stable/dart-convert/jsonEncode.html).

### Tolerate missing or loose values
<!-- {: .-snippet} -->

```dart
factory Item.fromJson(
  Map<String, dynamic> json,
) =>
    Item(
      name: json['name'] as String? ??
          'unknown',
      price:
          (json['price'] as num?)?.toInt() ??
              0,
    );
```

**Defaults absent fields.** JSON numbers arrive as `int` or `double`, so cast through `num` and use `??` for missing keys. See [JSON support](https://dart.dev/guides/json).

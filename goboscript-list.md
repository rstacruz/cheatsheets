---
title: How to use lists in Goboscript
link_title: Goboscript lists
subtitle: List declarations and operations
logo: { src: /assets/logos/goboscript.svg }
category: C-like
layout: snippet
parent: /goboscript
description: "Declare `list items = [1, 2, 3];`, then use `add 4 to items;`, `items[2]`, `length items`, and `delete items[1];` with 1-based indexes."
created_at: 2026-12-18
updated: 2026-12-18
last_verified_with: "goboscript 3.3.0 (6b93056)."
links:
  - title: Lists
    url: https://aspiz.uk/goboscript/docs/language/lists.html
  - title: Basic examples
    url: https://aspiz.uk/goboscript/docs/getting-started/basic-examples.html
---

## Lists
<!-- {: .-snippets} -->

### Declare a list
<!-- {: .-snippet} -->

```goboscript
list items = ["apple", "banana"];

onflag {
    add "cherry" to items;
    say items[1];
}
```
<!-- {: data-highlight="list"} -->

**Creates a list variable.** Indexes start at 1, so `items[1]` is the first item. See [Lists](https://aspiz.uk/goboscript/docs/language/lists.html).

### Update items
<!-- {: .-snippet} -->

```goboscript
list items = ["a", "b", "c"];

onflag {
    items[2] = "B";
    insert "A" at items[1];
    delete items[3];
    say length items;
}
```
<!-- {: data-highlight="items[2]; insert; delete; length"} -->

**Replaces, inserts, deletes, and counts.** `insert` shifts later items; `delete items;` clears the whole list. See [Lists](https://aspiz.uk/goboscript/docs/language/lists.html).

### Search and pick items
<!-- {: .-snippet} -->

```goboscript
list items = ["a", "b", "c"];

onflag {
    say "b" in items;
    say items["random"];
    say items["last"];
}
```
<!-- {: data-highlight='in; "random"; "last"'} -->

**Finds or picks items.** `in` returns the first matching index or 0; `"random"` and `"last"` pick without an index. See [Lists](https://aspiz.uk/goboscript/docs/language/lists.html).

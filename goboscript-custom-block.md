---
title: How to define custom blocks in Goboscript
link_title: Define Goboscript blocks
subtitle: Functions and procedures
logo: { src: /assets/logos/goboscript.svg }
category: C-like
layout: snippet
parent: /goboscript
description: "Define `func plus(a, b) { return $a + $b; }` to return a value, or use `proc` for a custom block with `$arg` inputs."
created_at: 2026-12-18
updated: 2026-12-18
last_verified_with: "goboscript 3.3.0 (6b93056)."
links:
  - title: Functions
    url: https://aspiz.uk/goboscript/docs/language/functions.html
  - title: Custom blocks
    url: https://aspiz.uk/goboscript/docs/language/custom-blocks.html
---

## Custom blocks
<!-- {: .-snippets} -->

### Define a procedure
<!-- {: .-snippet} -->

```goboscript
proc greet name {
    say "Hello, " & $name;
}

onflag {
    greet "Scratch";
}
```
<!-- {: data-highlight="proc"} -->

**Declares a custom block.** Call it without parentheses and read the argument with `$name`. See [Custom blocks](https://aspiz.uk/goboscript/docs/language/custom-blocks.html).

### Define a function
<!-- {: .-snippet} -->

```goboscript
func plus(a, b) {
    return $a + $b;
}

proc show_sum {
    say plus(5, 3);
}

onflag {
    show_sum;
}
```
<!-- {: data-highlight="func; return"} -->

**Returns a value.** Call functions from a `proc` without `nowarp` or another function; they run without screen refresh. See [Functions](https://aspiz.uk/goboscript/docs/language/functions.html).

### Add defaults and keywords
<!-- {: .-snippet} -->

```goboscript
func greet(name = "world") {
    return "Hello, " & $name;
}

proc demo {
    say greet();
    say greet(name: "Scratch");
}

onflag {
    demo;
}
```
<!-- {: data-highlight='name = "world"; name: "Scratch"'} -->

**Sets default and keyword arguments.** Declare defaults in the signature and call with `name: value` in any order. See [Functions](https://aspiz.uk/goboscript/docs/language/functions.html).

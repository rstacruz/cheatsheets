---
title: How to swap content with htmx
link_title: Swap htmx content
category: JavaScript libraries
subtitle: DOM insertion modes
layout: snippet
parent: /htmx
description: "Use `hx-target=\"#result\"` on a button to place response HTML in a different element."
last_verified_with: "htmx 4.0.2."
created_at: 2026-11-30
updated: 2026-11-30
links:
  - title: hx-swap reference
    url: https://four.htmx.org/reference/attributes/hx-swap
  - title: htmx cheatsheet
    url: /htmx
---

## Swap content
<!-- {: .-snippets} -->

### Target another element
<!-- {: .-snippet} -->

```html
<button hx-get="/info"
        hx-target="#result">Info</button>
<output id="result"></output>
```
<!-- {: data-highlight="hx-target"} -->

**Chooses where HTML lands.** The default target is the requesting element. See [hx-target](https://four.htmx.org/reference/attributes/hx-target).

### Append rows
<!-- {: .-snippet} -->

```html
<button hx-get="/more" hx-target="#list"
        hx-swap="append">
  More
</button>
<div id="list"></div>
```
<!-- {: data-highlight="append"} -->

**Adds after the last child.** Other insertions use `before`, `prepend` and `after`. See [hx-swap](https://four.htmx.org/reference/attributes/hx-swap).

### Replace the target
<!-- {: .-snippet} -->

```html
<button hx-get="/row/1" hx-swap="outerHTML">
```
<!-- {: data-highlight="outerHTML"} -->

**Replaces the whole element.** `innerHTML`, the default, only replaces its children. See [hx-swap](https://four.htmx.org/reference/attributes/hx-swap).

### Select from the response
<!-- {: .-snippet} -->

```html
<button hx-get="/page" hx-target="#result"
        hx-select="#main">
<output id="result"></output>
```
<!-- {: data-highlight="hx-select"} -->

**Swaps a selected fragment.** `hx-select` runs on the returned HTML. See [hx-select](https://four.htmx.org/reference/attributes/hx-select).

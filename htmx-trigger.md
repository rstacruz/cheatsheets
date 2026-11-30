---
title: How to trigger htmx requests
link_title: Trigger htmx requests
category: JavaScript libraries
subtitle: Request modifiers
layout: snippet
parent: /htmx
description: "Use `hx-trigger=\"keyup changed delay:500ms\"` to debounce a search by 500 milliseconds."
last_verified_with: "htmx 4.0.2."
created_at: 2026-11-30
updated: 2026-11-30
links:
  - title: hx-trigger reference
    url: https://four.htmx.org/reference/attributes/hx-trigger
  - title: htmx cheatsheet
    url: /htmx
---

## Trigger requests
<!-- {: .-snippets} -->

### Delay a search
<!-- {: .-snippet} -->

```html
<input name="q" hx-get="/search"
       hx-trigger="keyup changed delay:500ms"
       hx-target="#results">
<output id="results"></output>
```
<!-- {: data-highlight="hx-trigger"} -->

**Debounces the search.** `changed` skips repeat values; `delay` resets on each key. See [trigger modifiers](https://four.htmx.org/docs/#trigger-modifiers).

### Poll an endpoint
<!-- {: .-snippet} -->

```html
<div hx-get="/news" hx-trigger="every 2s"></div>
```
<!-- {: data-highlight="every 2s"} -->

**Polls every two seconds.** Each response swaps into the div. See [polling](https://four.htmx.org/docs/#polling).

### Trigger on first hover
<!-- {: .-snippet} -->

```html
<div hx-post="/view"
     hx-trigger="mouseenter once">Hover me</div>
```
<!-- {: data-highlight="mouseenter once"} -->

**Fires on first hover.** `once` skips later events. See [trigger modifiers](https://four.htmx.org/docs/#trigger-modifiers).

### Filter by event data
<!-- {: .-snippet} -->

```html
<button hx-get="/details"
        hx-trigger="click[ctrlKey]">
```
<!-- {: data-highlight="click[ctrlKey]"} -->

**Requires Ctrl+click.** The bracketed expression must evaluate to true. See [trigger filters](https://four.htmx.org/docs/#trigger-filters).

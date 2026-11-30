---
title: How to send parameters with hx-get
link_title: Send GET parameters
category: JavaScript libraries
subtitle: GET query parameters
layout: snippet
parent: /htmx
description: "Use `hx-get=\"/search\"` on a named input to send its value as a URL query parameter."
last_verified_with: "htmx 4.0.2."
created_at: 2026-11-30
updated: 2026-11-30
links:
  - title: hx-get reference
    url: https://four.htmx.org/reference/attributes/hx-get
  - title: htmx cheatsheet
    url: /htmx
---

## Send parameters
<!-- {: .-snippets} -->

### Send an input's value
<!-- {: .-snippet} -->

```html
<input name="q" hx-get="/search"
       hx-target="#results">
<output id="results"></output>
```
<!-- {: data-highlight="hx-get"} -->

**Sends the input's value.** The GET URL becomes `/search?q=...`. See [hx-get](https://four.htmx.org/reference/attributes/hx-get).

### Include another field
<!-- {: .-snippet} -->

```html
<input id="page" name="page" value="2">
<button hx-get="/rows" hx-include="#page">
  More
</button>
```
<!-- {: data-highlight="hx-include"} -->

**Includes a named field.** The request goes to `/rows?page=2`. See [hx-include](https://four.htmx.org/reference/attributes/hx-include).

### Compute a value
<!-- {: .-snippet} -->

```html
<button hx-get="/save" hx-vals='js:{n: 1 + 1}'>
  Fetch
</button>
```
<!-- {: data-highlight="hx-vals"} -->

**Builds values in JavaScript.** The request carries `?n=2`. See [hx-vals](https://four.htmx.org/reference/attributes/hx-vals).

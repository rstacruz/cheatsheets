---
title: How to include form fields with hx-include
link_title: Include form fields
category: JavaScript libraries
subtitle: Form field values
layout: snippet
parent: /htmx
description: "Use `hx-include=\"#extra\"` on a button to post an outside field's value with its request."
last_verified_with: "htmx 4.0.2."
created_at: 2026-11-30
updated: 2026-11-30
links:
  - title: hx-include reference
    url: https://four.htmx.org/reference/attributes/hx-include
  - title: htmx cheatsheet
    url: /htmx
---

## Include fields
<!-- {: .-snippets} -->

### Include an outside field
<!-- {: .-snippet} -->

```html
<input id="extra" name="extra" value="42">
<button hx-post="/save"
        hx-include="#extra">Save</button>
```
<!-- {: data-highlight="hx-include"} -->

**Includes the selected field.** The POST body is `extra=42`. See [hx-include](https://four.htmx.org/reference/attributes/hx-include).

### Include several fields
<!-- {: .-snippet} -->

```html
<input id="title" name="title" value="Hi">
<textarea id="body" name="body">Text</textarea>
<button hx-post="/save"
        hx-include="#title, #body">
  Save
</button>
```
<!-- {: data-highlight="#title, #body"} -->

**Includes a CSS selector list.** Every matching input contributes its value. See [hx-include](https://four.htmx.org/reference/attributes/hx-include).

### Include a whole form
<!-- {: .-snippet} -->

```html
<form id="f"><input name="in" value="v"></form>
<button hx-post="/save" hx-include="#f">
  Save
</button>
```
<!-- {: data-highlight="#f"} -->

**Includes every form input.** The POST body is `in=v`. See [hx-include](https://four.htmx.org/reference/attributes/hx-include).

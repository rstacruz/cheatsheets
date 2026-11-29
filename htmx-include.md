---
title: How to include form fields with hx-include
link_title: htmx include fields
category: JavaScript libraries
subtitle: Form field values
layout: snippet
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

### Outside the form
<!-- {: .-snippet} -->

```html
<input id="extra" name="extra" value="42">
<button hx-post="/save"
        hx-include="#extra">Save</button>
```
<!-- {: data-highlight="hx-include"} -->

**Includes the selected field.** The POST body is `extra=42`. See [hx-include](https://four.htmx.org/reference/attributes/hx-include).

### Multiple fields
<!-- {: .-snippet} -->

```html
<button hx-post="/save"
        hx-include="#title, #body">
  Save
</button>
```
<!-- {: data-highlight="#title, #body"} -->

**Takes a selector list.** Every matching input contributes its value. See [hx-include](https://four.htmx.org/reference/attributes/hx-include).

### A whole form
<!-- {: .-snippet} -->

```html
<form id="f"><input name="in" value="v"></form>
<button hx-post="/save" hx-include="#f">
  Save
</button>
```
<!-- {: data-highlight="#f"} -->

**Includes every form input.** The POST body is `in=v`. See [hx-include](https://four.htmx.org/reference/attributes/hx-include).

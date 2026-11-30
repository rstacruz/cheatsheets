---
title: How to use CSS pseudo-classes
link_title: CSS pseudo-classes
subtitle: Style elements by state
logo: { src: /assets/logos/css.svg, mono: true }
category: CSS
layout: snippet
parent: /css
description: "Use `:focus-visible` to show a keyboard focus ring on links and buttons without ringing mouse clicks."
last_verified_with: "Selectors Level 4."
created_at: 2026-11-24
updated: 2026-11-28
tier: t3
links:
  - title: MDN pseudo-classes
    url: https://developer.mozilla.org/en-US/docs/Web/CSS/Pseudo-classes
  - title: Selectors Level 4
    url: https://www.w3.org/TR/selectors-4/
---

## Pseudo-classes
<!-- {: .-snippets} -->

### Hover and focus
<!-- {: .-snippet} -->

```css
a:hover {
  text-decoration: underline;
}

a:focus-visible {
  outline: 2px solid blue;
}
```
<!-- {: data-highlight=":focus-visible"} -->

**Adds a focus ring.** `:focus-visible` matches when the browser wants a visible ring for keyboard users; mouse clicks on links and buttons do not trigger it. See [pseudo-classes](https://developer.mozilla.org/en-US/docs/Web/CSS/Pseudo-classes).

### First and last child
<!-- {: .-snippet} -->

```css
li:first-child {
  margin-top: 0;
}

li:last-child {
  margin-bottom: 0;
}
```
<!-- {: data-highlight=":first-child; :last-child"} -->

**Removes outer margins.** The first and last items match only when they are the first or last child of their parent. See [:first-child](https://developer.mozilla.org/en-US/docs/Web/CSS/:first-child).

### Odd rows
<!-- {: .-snippet} -->

```css
tr:nth-child(odd) {
  background: #f6f6f6;
}
```
<!-- {: data-highlight=":nth-child(odd)"} -->

**Zebras a table.** `odd` can also be written `2n+1`, and `even` or `2n` pick the other rows; see [:nth-child()](https://developer.mozilla.org/en-US/docs/Web/CSS/:nth-child).

### Invalid fields after interaction
<!-- {: .-snippet} -->

```css
input:user-invalid {
  border-color: red;
}
```
<!-- {: data-highlight=":user-invalid"} -->

**Styles invalid fields.** `:user-invalid` matches only after the user edits or submits the form, so untouched fields are not marked invalid on load. See [:user-invalid](https://developer.mozilla.org/en-US/docs/Web/CSS/:user-invalid).

### Parent selector
<!-- {: .-snippet} -->

```css
.card:has(img) {
  padding: 0;
}
```
<!-- {: data-highlight=":has(img)"} -->

**Styles a parent.** `:has()` takes a relative selector based on children, so `:has(img)` matches an element containing an image. See [:has()](https://developer.mozilla.org/en-US/docs/Web/CSS/:has).

### Zero specificity
<!-- {: .-snippet} -->

```css
:where(h1, h2, h3) {
  margin-block: 0;
}
```
<!-- {: data-highlight=":where(h1, h2, h3)"} -->

**Styles selectors with zero specificity.** `:where()` groups selectors without adding weight, while `:is()` takes the specificity of its most specific argument; see [:where()](https://developer.mozilla.org/en-US/docs/Web/CSS/:where).

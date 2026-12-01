---
title: How to animate a hover state in CSS
link_title: CSS hover transition
subtitle: Reverse smoothly on exit
logo: { set: icon-park-outline, name: play }
category: CSS
layout: snippet
parent: /css
description: "Set `transition: background-color 200ms ease` on the base rule, then change `background-color` in `:hover` so the effect reverses on exit."
last_verified_with: "CSS Transitions Level 1, CSS Transforms Level 2."
created_at: 2026-12-02
updated: 2026-12-02
links:
  - title: Using CSS transitions
    url: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_transitions/Using_CSS_transitions
  - title: MDN translate()
    url: https://developer.mozilla.org/en-US/docs/Web/CSS/transform-function/translate
---

## Hover transition
<!-- {: .-snippets} -->

### Color change
<!-- {: .-snippet} -->

```css
.button {
  background-color: rebeccapurple;
  transition: background-color 200ms ease;
}

.button:hover {
  background-color: mediumvioletred;
}
```
<!-- {: data-highlight="transition:"} -->

**Animates the color.** Declaring the transition on the base rule also animates the return. See [Using CSS transitions](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_transitions/Using_CSS_transitions).

### Lift on hover
<!-- {: .-snippet} -->

```css
.button {
  transition: transform 200ms ease;
}

.button:hover {
  transform: translateY(-2px);
}
```
<!-- {: data-highlight="translateY("} -->

**Lifts the element.** `translateY` moves it without triggering layout. See [translate()](https://developer.mozilla.org/en-US/docs/Web/CSS/transform-function/translate).

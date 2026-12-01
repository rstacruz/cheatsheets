---
title: How to use custom easing in CSS
link_title: CSS easing curves
subtitle: Shape acceleration
logo: { set: icon-park-outline, name: speed }
category: CSS
layout: snippet
parent: /css
description: "Use `transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);` for a custom acceleration curve, or `steps(4)` for discrete frames."
last_verified_with: "CSS Easing Functions Level 1, CSS Transitions Level 1."
created_at: 2026-12-02
updated: 2026-12-02
links:
  - title: MDN easing functions
    url: https://developer.mozilla.org/en-US/docs/Web/CSS/easing-function
  - title: MDN transition-timing-function
    url: https://developer.mozilla.org/en-US/docs/Web/CSS/transition-timing-function
---

## Easing
<!-- {: .-snippets} -->

### Custom curve
<!-- {: .-snippet} -->

```css
.button {
  transition: transform 300ms
    cubic-bezier(0.4, 0, 0.2, 1);
}
```
<!-- {: data-highlight="cubic-bezier("} -->

**Shapes acceleration.** The four numbers set the two control points of the curve. See [easing functions](https://developer.mozilla.org/en-US/docs/Web/CSS/easing-function).

### Stepped motion
<!-- {: .-snippet} -->

```css
@keyframes reveal {
  from { opacity: 0; }
  to { opacity: 1; }
}

.stepper {
  animation: reveal 1s steps(4, end);
}
```
<!-- {: data-highlight="steps("} -->

**Advances in frames.** `steps(4, end)` holds four positions instead of interpolating. See [easing functions](https://developer.mozilla.org/en-US/docs/Web/CSS/easing-function).

### Presets
<!-- {: .-snippet} -->

```css
transition-timing-function: ease-in-out;
```
<!-- {: data-highlight="ease-in-out"} -->

**Names built-in curves.** `ease` is the default when no timing function is set. See [easing functions](https://developer.mozilla.org/en-US/docs/Web/CSS/easing-function).

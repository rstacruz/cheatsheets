---
title: How to fade an element in with CSS
link_title: CSS fade in
subtitle: Reveal with opacity
logo: { set: icon-park-outline, name: play }
category: CSS
layout: snippet
parent: /css
description: "Use `@keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }` with `animation: fade-in 300ms ease-out;` to reveal an element."
last_verified_with: "CSS Animations Level 1, CSS Transitions Level 1."
created_at: 2026-12-02
updated: 2026-12-02
links:
  - title: Using CSS animations
    url: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_animations/Using_CSS_animations
  - title: MDN opacity
    url: https://developer.mozilla.org/en-US/docs/Web/CSS/opacity
---

## Fade in
<!-- {: .-snippets} -->

### Simple fade
<!-- {: .-snippet} -->

```css
@keyframes fade-in {
  from { opacity: 0; }
  to { opacity: 1; }
}

.card {
  animation: fade-in 300ms ease-out;
}
```
<!-- {: data-highlight="fade-in"} -->

**Reveals on load.** The animation runs once when the element renders. See [Using CSS animations](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_animations/Using_CSS_animations).

### Fade and slide
<!-- {: .-snippet} -->

```css
@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(12px);
  }
  to { opacity: 1; transform: translateY(0); }
}

.card { animation: rise 300ms ease-out; }
```
<!-- {: data-highlight="opacity; translateY("} -->

**Combines motion with opacity.** Transform runs on the compositor, so the reveal stays smooth. See [translate()](https://developer.mozilla.org/en-US/docs/Web/CSS/transform-function/translate).

### On hover
<!-- {: .-snippet} -->

```css
.card {
  opacity: 0;
  transition: opacity 200ms ease;
}

.card:hover { opacity: 1; }
```
<!-- {: data-highlight="transition:"} -->

**Fades on hover.** The transition reverses when the pointer leaves. See [transition](https://developer.mozilla.org/en-US/docs/Web/CSS/transition).

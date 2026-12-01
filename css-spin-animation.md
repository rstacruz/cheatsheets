---
title: How to make a CSS spinner
link_title: CSS spinner
subtitle: Infinite rotation loader
logo: { set: icon-park-outline, name: loading }
category: CSS
layout: snippet
parent: /css
description: "Use `@keyframes spin { to { transform: rotate(360deg); } }` with `animation: spin 1s linear infinite;` for a CSS loading spinner."
last_verified_with: "CSS Animations Level 1, CSS Transforms Level 2."
created_at: 2026-12-02
updated: 2026-12-02
links:
  - title: MDN animation
    url: https://developer.mozilla.org/en-US/docs/Web/CSS/animation
  - title: MDN rotate()
    url: https://developer.mozilla.org/en-US/docs/Web/CSS/transform-function/rotate
---

## Spinner
<!-- {: .-snippets} -->

### Rotating loader
<!-- {: .-snippet} -->

```css
@keyframes spin {
  to { transform: rotate(360deg); }
}

.spinner {
  animation: spin 1s linear infinite;
}
```
<!-- {: data-highlight="spin"} -->

**Rotates continuously.** `linear` keeps the speed even and `infinite` repeats the turn. See [animation](https://developer.mozilla.org/en-US/docs/Web/CSS/animation).

### Staggered dots
<!-- {: .-snippet} -->

```css
@keyframes pulse {
  0%, 60%, 100% { opacity: 0.3; }
  30% { opacity: 1; }
}

.dot { animation: pulse 1.4s infinite; }
.dot:nth-child(2) { animation-delay: 0.2s; }
.dot:nth-child(3) { animation-delay: 0.4s; }
```
<!-- {: data-highlight="animation-delay"} -->

**Offsets each dot.** A delay shifts each dot into a different phase of the same pulse. See [animation-delay](https://developer.mozilla.org/en-US/docs/Web/CSS/animation-delay).

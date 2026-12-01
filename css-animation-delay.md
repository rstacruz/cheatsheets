---
title: How to delay a CSS animation
link_title: CSS animation delay
subtitle: Wait before starting
logo: { set: icon-park-outline, name: loading }
category: CSS
layout: snippet
parent: /css
description: "Add a delay with `animation: slide 1s ease 500ms both;` so the first frame applies while the animation waits."
last_verified_with: "CSS Animations Level 1."
created_at: 2026-12-02
updated: 2026-12-02
links:
  - title: MDN animation-delay
    url: https://developer.mozilla.org/en-US/docs/Web/CSS/animation-delay
  - title: MDN animation-fill-mode
    url: https://developer.mozilla.org/en-US/docs/Web/CSS/animation-fill-mode
---

## Animation delay
<!-- {: .-snippets} -->

### Start after a wait
<!-- {: .-snippet} -->

```css
@keyframes slide {
  to { transform: translateX(100px); }
}

.card {
  animation: 1s ease 500ms both slide;
}
```
<!-- {: data-highlight="500ms"} -->

**Waits before starting.** `both` holds the first frame during the delay. See [animation-delay](https://developer.mozilla.org/en-US/docs/Web/CSS/animation-delay).

### Stagger siblings
<!-- {: .-snippet} -->

```css
@keyframes fade-in {
  from { opacity: 0; }
  to { opacity: 1; }
}

.item { animation: 300ms ease fade-in; }
.item:nth-child(2) { animation-delay: 100ms; }
.item:nth-child(3) { animation-delay: 200ms; }
```
<!-- {: data-highlight="animation-delay"} -->

**Offsets each item.** A longer delay starts each sibling later. See [animation-delay](https://developer.mozilla.org/en-US/docs/Web/CSS/animation-delay).

### Pause between loops
<!-- {: .-snippet} -->

```css
@keyframes blink {
  0%, 80% { opacity: 1; }
  90%, 100% { opacity: 0; }
}

.badge {
  animation: 2s linear blink infinite;
}
```
<!-- {: data-highlight="90%, 100%"} -->

**Holds inside each loop.** A delay waits once; build the pause into the keyframes to repeat it. See [@keyframes](https://developer.mozilla.org/en-US/docs/Web/CSS/@keyframes).

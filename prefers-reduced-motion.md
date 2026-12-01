---
title: How to turn off animations for reduced motion
link_title: Reduced motion CSS
subtitle: Respect the OS setting
logo: { set: icon-park-outline, name: speed }
category: CSS
layout: snippet
parent: /css
description: "Use `@media (prefers-reduced-motion: reduce) { .spinner { animation: none; } }` to stop motion for users who ask for less."
last_verified_with: "Media Queries Level 5, CSS Animations Level 1."
created_at: 2026-12-02
updated: 2026-12-02
links:
  - title: MDN prefers-reduced-motion
    url: https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion
  - title: MDN matchMedia()
    url: https://developer.mozilla.org/en-US/docs/Web/API/Window/matchMedia
---

## Reduced motion
<!-- {: .-snippets} -->

### Stop an animation
<!-- {: .-snippet} -->

```css
@media (prefers-reduced-motion: reduce) {
  .spinner { animation: none; }
}
```
<!-- {: data-highlight="prefers-reduced-motion"} -->

**Removes the motion.** The rule applies when the OS requests reduced motion. See [prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion).

### Shorten a transition
<!-- {: .-snippet} -->

```css
@media (prefers-reduced-motion: reduce) {
  .slide {
    animation-duration: 1ms;
    transition-duration: 1ms;
  }
}
```
<!-- {: data-highlight="animation-duration; transition-duration"} -->

**Skips most of the movement.** A near-zero duration reaches the final frame quickly. See [animation-duration](https://developer.mozilla.org/en-US/docs/Web/CSS/animation-duration).

### Check in JavaScript
<!-- {: .-snippet} -->

```js
const reduce = matchMedia(
  '(prefers-reduced-motion: reduce)'
)

// Skip motion you start in JavaScript
if (!reduce.matches) startAnimation()
```
<!-- {: data-highlight="matchMedia("} -->

**Reads the same setting.** Check `matches` before starting motion you control in JavaScript. See [matchMedia()](https://developer.mozilla.org/en-US/docs/Web/API/Window/matchMedia).

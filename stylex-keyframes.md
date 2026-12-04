---
title: How to animate with StyleX keyframes
link_title: StyleX keyframes
subtitle: CSS animations from JS
logo: { src: /assets/logos/stylex.svg }
category: CSS
layout: snippet
parent: /stylex
description: 'Create a `@keyframes` rule with `stylex.keyframes()` and set `animationName` to its returned name in a `stylex.create()` style.'
last_verified_with: "StyleX 0.19.2."
created_at: 2026-12-04
updated: 2026-12-04
links:
  - title: stylex.keyframes
    url: https://stylexjs.com/docs/api/javascript/keyframes/
  - title: StyleX cheatsheet
    url: /stylex
---

## Keyframes
<!-- {: .-snippets} -->

### Define and apply
<!-- {: .-snippet} -->

```jsx
const fadeIn = stylex.keyframes({
  from: { opacity: 0 },
  to: { opacity: 1 },
})

const styles = stylex.create({
  base: {
    animationName: fadeIn,
    animationDuration: '1s',
  },
})
```
<!-- {: data-highlight="keyframes("} -->

**Returns a name.** Declare keyframes in the same file where `animationName` uses them. See [stylex.keyframes](https://stylexjs.com/docs/api/javascript/keyframes/).

### Chain animations
<!-- {: .-snippet} -->

```jsx
const fadeIn = stylex.keyframes({
  from: { opacity: 0 },
  to: { opacity: 1 },
})
const expand = stylex.keyframes({
  from: { maxHeight: '0px' },
  to: { maxHeight: '1000px' },
})

const styles = stylex.create({
  open: {
    animationName: `${fadeIn}, ${expand}`,
    animationDuration: '1s, 1s',
  },
})
```
<!-- {: data-highlight="${fadeIn}, ${expand}"} -->

**Runs both together.** Comma-separated animation values pair by position with their durations. See [stylex.keyframes](https://stylexjs.com/docs/api/javascript/keyframes/).

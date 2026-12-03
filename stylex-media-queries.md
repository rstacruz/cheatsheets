---
title: How to write media queries in StyleX
link_title: StyleX media queries
subtitle: Responsive property values
logo: { src: /assets/logos/stylex.svg }
category: CSS
layout: snippet
parent: /stylex
description: 'Put `@media (max-width: 800px)` inside a StyleX property value, beside `default`, to change one property at that breakpoint.'
last_verified_with: "StyleX 0.19.2."
created_at: 2026-12-04
updated: 2026-12-04
links:
  - title: Defining styles
    url: https://stylexjs.com/docs/learn/styling-ui/defining-styles/
  - title: StyleX cheatsheet
    url: /stylex
---

## Media queries
<!-- {: .-snippets} -->

### Set a breakpoint value
<!-- {: .-snippet} -->

```jsx
const styles = stylex.create({
  base: {
    width: {
      default: 800,
      '@media (max-width: 800px)': '100%',
    },
  },
})
```
<!-- {: data-highlight="@media (max-width: 800px)"} -->

**Scopes one property.** Media queries are conditions inside a value, not separate style objects. See [Defining styles](https://stylexjs.com/docs/learn/styling-ui/defining-styles/).

### Combine with hover
<!-- {: .-snippet} -->

```jsx
const styles = stylex.create({
  button: {
    color: {
      default: 'blue',
      ':hover': {
        default: null,
        '@media (hover: hover)': 'darkblue',
      },
    },
  },
})
```
<!-- {: data-highlight="@media (hover: hover)"} -->

**Nests conditions.** A `null` default leaves the base colour unchanged until the media query matches. See [Defining styles](https://stylexjs.com/docs/learn/styling-ui/defining-styles/).

### Share breakpoints
<!-- {: .-snippet} -->

#### breakpoints.stylex.js

```js
import * as stylex from '@stylexjs/stylex'

export const breakpoints = stylex.defineConsts({
  small: '@media (max-width: 600px)',
  large: '@media (min-width: 1025px)',
})
```
<!-- {: data-highlight="defineConsts("} -->

**Inlines shared values.** `defineConsts()` exports named breakpoints without creating CSS variables. See [stylex.defineConsts](https://stylexjs.com/docs/api/javascript/defineConsts/).

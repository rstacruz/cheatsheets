---
title: How to create a theme in StyleX
link_title: StyleX themes
subtitle: Override tokens per subtree
logo: { src: /assets/logos/stylex.svg }
category: CSS
layout: snippet
parent: /stylex
description: 'Define tokens with `stylex.defineVars()` in a `.stylex.js` file, then use `stylex.createTheme()` to override them for a subtree.'
last_verified_with: "StyleX 0.19.2."
created_at: 2026-12-04
updated: 2026-12-04
links:
  - title: Defining variables
    url: https://stylexjs.com/docs/learn/theming/defining-variables/
  - title: StyleX cheatsheet
    url: /stylex
---

## Themes
<!-- {: .-snippets} -->

### Define tokens
<!-- {: .-snippet} -->

#### tokens.stylex.js

```js
import * as stylex from '@stylexjs/stylex'

export const colors = stylex.defineVars({
  accent: 'blue',
  background: 'white',
})
```
<!-- {: data-highlight="defineVars("} -->

**Creates CSS variables.** `defineVars()` needs named exports in a `.stylex.*` file, such as `.stylex.js` or `.stylex.ts`. See [Defining variables](https://stylexjs.com/docs/learn/theming/defining-variables/).

### Override tokens
<!-- {: .-snippet} -->

```jsx
const dark = stylex.createTheme(colors, {
  accent: 'lightblue',
  background: 'black',
})
const panel = stylex.createTheme(colors, {
  accent: 'yellow',
  background: '#222',
});

<div {...stylex.props(dark)}>
  <section {...stylex.props(panel)}>
    {children}
  </section>
</div>
```
<!-- {: data-highlight="createTheme("} -->

**Themes a subtree.** Spread the returned style on a root; a nested theme overrides it. See [stylex.createTheme](https://stylexjs.com/docs/api/javascript/createTheme/).

### Follow system theme
<!-- {: .-snippet} -->

```js
const DARK =
  '@media (prefers-color-scheme: dark)'

export const colors = stylex.defineVars({
  background: {
    default: 'white',
    [DARK]: 'black',
  },
  accent: {
    default: 'blue',
    [DARK]: 'lightblue',
  },
})
```
<!-- {: data-highlight="[DARK]"} -->

**Uses a media query.** Token values accept `@media` conditions with a required `default`. See [Defining variables](https://stylexjs.com/docs/learn/theming/defining-variables/).

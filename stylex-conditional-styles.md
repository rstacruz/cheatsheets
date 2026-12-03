---
title: How to apply conditional styles in StyleX
link_title: StyleX conditional styles
subtitle: Toggle styles at runtime
logo: { src: /assets/logos/stylex.svg }
category: CSS
layout: snippet
parent: /stylex
description: 'Use `stylex.props(styles.base, isActive && styles.active)` to add a style only when a condition is true; falsy values are ignored.'
last_verified_with: "StyleX 0.19.2."
created_at: 2026-12-04
updated: 2026-12-04
links:
  - title: Using styles
    url: https://stylexjs.com/docs/learn/styling-ui/using-styles/
  - title: StyleX cheatsheet
    url: /stylex
---

## Conditional styles
<!-- {: .-snippets} -->

### Toggle a style
<!-- {: .-snippet} -->

```jsx
<div
  {...stylex.props(
    styles.base,
    isActive && styles.active,
  )}
/>
```
<!-- {: data-highlight="isActive && styles.active"} -->

**Adds one style.** `props()` ignores `false`, so inactive styles are skipped. See [Using styles](https://stylexjs.com/docs/learn/styling-ui/using-styles/).

### Choose between styles
<!-- {: .-snippet} -->

```jsx
<button
  {...stylex.props(
    styles.base,
    isPrimary
      ? styles.primary
      : styles.secondary,
  )}
/>
```
<!-- {: data-highlight="styles.primary; styles.secondary"} -->

**Picks one branch.** A ternary keeps both predefined styles in the same `props()` call. See [Using styles](https://stylexjs.com/docs/learn/styling-ui/using-styles/).

### Merge conditional style props
<!-- {: .-snippet} -->

```jsx
import type {
  StyleXStyles,
} from '@stylexjs/stylex'

type Props = {
  isActive?: boolean
  style?: StyleXStyles
}

function Box({ isActive, style }: Props) {
  return (
    <div
      {...stylex.props(
        styles.base,
        isActive && styles.active,
        style,
      )}
    />
  )
}
```
<!-- {: data-highlight="style?: StyleXStyles"} -->

**Forwards conditions.** Caller styles join the same conditional merge and apply last. See [Static types](https://stylexjs.com/docs/learn/static-types).

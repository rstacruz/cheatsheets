---
title: How to use dynamic values in StyleX
link_title: StyleX dynamic styles
subtitle: Runtime values in compiled styles
logo: { src: /assets/logos/stylex.svg }
category: CSS
layout: snippet
parent: /stylex
description: 'Define a StyleX style as a function, such as `bar: (height) => ({ height })`, when a value is known only at runtime.'
last_verified_with: "StyleX 0.19.2."
created_at: 2026-12-04
updated: 2026-12-04
links:
  - title: Defining styles
    url: https://stylexjs.com/docs/learn/styling-ui/defining-styles/
  - title: StyleX cheatsheet
    url: /stylex
---

## Dynamic values
<!-- {: .-snippets} -->

### Style with a runtime value
<!-- {: .-snippet} -->

```jsx
const styles = stylex.create({
  bar: (height) => ({
    height,
  }),
});

<div {...stylex.props(styles.bar(height))} />
```
<!-- {: data-highlight="styles.bar(height)"} -->

**Passes a value at runtime.** The function body must be an object literal; StyleX sets a CSS variable. See [Defining styles](https://stylexjs.com/docs/learn/styling-ui/defining-styles/).

### Use a dynamic atom
<!-- {: .-snippet} -->

```jsx
import x from '@stylexjs/atoms'

<button {...stylex.props(x.color(color))} />
```
<!-- {: data-highlight="x.color(color)"} -->

**Skips a namespace.** Install `@stylexjs/atoms`; dynamic atoms use the same CSS variable mechanism. See [@stylexjs/atoms](https://stylexjs.com/docs/api/javascript/atoms/).

### Dynamic value in a condition
<!-- {: .-snippet} -->

```jsx
const styles = stylex.create({
  bar: (height) => ({
    height: {
      default: height,
      '@media (max-width: 600px)': height / 2,
    },
  }),
})
```
<!-- {: data-highlight="'@media (max-width: 600px)': height / 2"} -->

**Varies by condition.** Dynamic values work inside nested media queries and pseudo-classes. See [Defining styles](https://stylexjs.com/docs/learn/styling-ui/defining-styles/).

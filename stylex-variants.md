---
title: How to build variants in StyleX
link_title: StyleX variants
subtitle: Named style sets per prop
logo: { src: /assets/logos/stylex.svg }
category: CSS
layout: snippet
parent: /stylex
description: 'Define styles named after each variant and select them with `styles[variant]`, then merge several groups with `stylex.props()`.'
last_verified_with: "StyleX 0.19.2."
created_at: 2026-12-04
updated: 2026-12-04
links:
  - title: Variants
    url: https://stylexjs.com/docs/learn/recipes/variants
  - title: StyleX cheatsheet
    url: /stylex
---

## Variants
<!-- {: .-snippets} -->

### Select a variant
<!-- {: .-snippet} -->

```jsx
const colorVariants = stylex.create({
  primary: { backgroundColor: 'blue' },
  secondary: { backgroundColor: 'gray' },
});

<button
  {...stylex.props(colorVariants[color])}
/>
```
<!-- {: data-highlight="colorVariants[color]"} -->

**Looks up a style.** The variant prop is a key into a style object; no extra variant API is needed. See [Variants](https://stylexjs.com/docs/learn/recipes/variants).

### Merge variant groups
<!-- {: .-snippet} -->

```jsx
const styles = stylex.create({
  base: { padding: 8 },
})
const sizeVariants = stylex.create({
  small: { fontSize: '1rem' },
  medium: { fontSize: '1.2rem' },
});

<button
  {...stylex.props(
    styles.base,
    colorVariants[color],
    sizeVariants[size],
  )}
/>
```

**Combines independent props.** Later styles override earlier ones when two groups set the same property. See [Variants](https://stylexjs.com/docs/learn/recipes/variants).

### Add a compound variant
<!-- {: .-snippet} -->

```jsx
const styles = stylex.create({
  base: { borderWidth: 0 },
  disabled: { cursor: 'not-allowed' },
});

<button
  {...stylex.props(
    styles.base,
    colorVariants[color],
    disabled && styles.disabled,
  )}
/>
```
<!-- {: data-highlight="disabled && styles.disabled"} -->

**Overrides for a state.** Applying `disabled` last makes it win over the chosen colour variant. See [Variants](https://stylexjs.com/docs/learn/recipes/variants).

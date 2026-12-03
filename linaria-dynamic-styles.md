---
title: How to use dynamic styles in Linaria
link_title: Linaria dynamic styles
subtitle: Values from props and state
logo: { set: icon-park-outline, name: paint }
category: CSS
layout: snippet
parent: /linaria
description: 'Pass a changing value through `var(--box-size)` and a `style` prop, or read props in `styled`; the `css` tag cannot read props itself.'
last_verified_with: "Linaria 8.4.0, WyW-in-JS 2.7.2, React 19.3.1."
created_at: 2026-12-03
updated: 2026-12-03
links:
  - title: Dynamic styles
    url: https://github.com/callstack/linaria/blob/master/docs/DYNAMIC_STYLES.md
  - title: Linaria cheatsheet
    url: /linaria
---

## Dynamic styles
<!-- {: .-snippets} -->

### Pass a CSS variable
<!-- {: .-snippet} -->

```jsx
const box = css`
  width: var(--box-size);
`

<div
  className={box}
  style={{ '--box-size': size }}
/>
```
<!-- {: data-highlight="var(--box-size)"} -->

**Moves state into a variable.** The rule stays static; only the custom property changes when the element re-renders. See [CSS custom properties](https://github.com/callstack/linaria/blob/master/docs/DYNAMIC_STYLES.md).

### Read props in styled
<!-- {: .-snippet} -->

```jsx
const Badge = styled.span`
  color: ${(p) => p.color};
`

<Badge color="tomato">New</Badge>
```
<!-- {: data-highlight="p.color"} -->

**Compiles props to variables.** A function interpolation becomes a CSS custom property set on the element's `style`. See [Prop-based styles](https://github.com/callstack/linaria/blob/master/docs/BASICS.md).

### Switch with data attributes
<!-- {: .-snippet} -->

```jsx
const status = css`
  &[data-state="ok"] {
    color: green;
  }
`

<div className={status} data-state="ok" />
```
<!-- {: data-highlight="data-state"} -->

**Picks a prepared rule.** Use this when the possible values are known ahead of time and the rules can stay in the stylesheet. See [Data attributes](https://github.com/callstack/linaria/blob/master/docs/DYNAMIC_STYLES.md).

### Keep one-off values inline
<!-- {: .-snippet} -->

```jsx
<div style={{ width: size }} />
```
<!-- {: data-highlight="width: size"} -->

**Avoids a generated rule.** Inline styles cannot express pseudo-classes or media queries, so use them only for simple values. See [Inline styles](https://github.com/callstack/linaria/blob/master/docs/DYNAMIC_STYLES.md).

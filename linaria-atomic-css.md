---
title: How to use atomic CSS in Linaria
link_title: Linaria atomic CSS
subtitle: One class per declaration
logo: { set: icon-park-outline, name: paint }
category: CSS
layout: snippet
parent: /linaria
description: 'Import `css` from `@linaria/atomic` to emit one class per declaration, then combine them with `cx()`.'
last_verified_with: "Linaria 8.4.0, WyW-in-JS 2.7.2."
created_at: 2026-12-03
updated: 2026-12-04
links:
  - title: Atomic CSS
    url: https://github.com/callstack/linaria/blob/master/docs/ATOMIC_CSS.md
  - title: Linaria cheatsheet
    url: /linaria
---

## Atomic CSS
<!-- {: .-snippets} -->

### Use the atomic `css` tag
<!-- {: .-snippet} -->

```jsx
import { css } from '@linaria/atomic'

const blue = css`
  background: blue;
  border: 1px solid black;
`

<div className={blue} />
```
<!-- {: data-highlight="@linaria/atomic"} -->

**Emits one class per declaration.** Each declaration becomes an atom such as `atm_26_13q2bts`, so duplicate values are shared. See [Atomic CSS](https://github.com/callstack/linaria/blob/master/docs/ATOMIC_CSS.md).

### Combine atoms with cx
<!-- {: .-snippet} -->

```jsx
import { cx } from '@linaria/core'
import { css } from '@linaria/atomic'

const red = css`background: red;`
const blue = css`background: blue;`

<div className={cx(red, blue)} />
```
<!-- {: data-highlight="cx(red"} -->

**Keeps the last property.** `cx` drops earlier atoms that set the same property, so application order wins. See [Atomic CSS](https://github.com/callstack/linaria/blob/master/docs/ATOMIC_CSS.md).

### Inspect the output
<!-- {: .-snippet} -->

```css
.atm_26_13q2bts{background:blue;}
.atm_3f_97hwo{border:1px solid black;}
```

**Splits one rule into atoms.** The atomic tag emits a class per declaration, while the `@linaria/core` tag emits one class for the whole rule. See [Atomic CSS](https://github.com/callstack/linaria/blob/master/docs/ATOMIC_CSS.md).

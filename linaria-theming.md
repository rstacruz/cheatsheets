---
title: How to theme Linaria components
link_title: Linaria theming
subtitle: Themes with CSS variables
logo: { set: icon-park-outline, name: paint }
category: CSS
layout: snippet
parent: /linaria
description: 'Set `--bg: #111` and `--fg: #eee` in a theme class, then read them with `var(--bg, white)` in styled components.'
last_verified_with: "Linaria 8.4.0, WyW-in-JS 2.7.2."
created_at: 2026-12-03
updated: 2026-12-03
links:
  - title: Theming
    url: https://github.com/callstack/linaria/blob/master/docs/THEMING.md
  - title: Linaria cheatsheet
    url: /linaria
---

## Theming
<!-- {: .-snippets} -->

### Set variables on a class
<!-- {: .-snippet} -->

```jsx
const dark = css`
  --bg: #111;
  --fg: #eee;
`

<div className={dark}>...</div>
```
<!-- {: data-highlight="--bg"} -->

**Scopes the theme.** Descendants inherit the values, so applying the class to a root element themes the page. See [Theming](https://github.com/callstack/linaria/blob/master/docs/THEMING.md).

### Read variables in components
<!-- {: .-snippet} -->

```js
const Panel = styled.div`
  background: var(--bg, white);
  color: var(--fg, black);
`
```
<!-- {: data-highlight="var(--bg, white)"} -->

**Inherits the nearest theme.** The fallback keeps the component usable when no theme class is present. See [Theming](https://github.com/callstack/linaria/blob/master/docs/THEMING.md).

### Theme without variables
<!-- {: .-snippet} -->

```js
const Header = styled.h1`
  .theme-dark & {
    color: white;
  }
`
```
<!-- {: data-highlight=".theme-dark &"} -->

**Uses a parent class instead.** This works in older browsers that do not support custom properties. See [Theming](https://github.com/callstack/linaria/blob/master/docs/THEMING.md).

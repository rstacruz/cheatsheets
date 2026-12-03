---
title: How to add global styles in Linaria
link_title: Linaria global styles
subtitle: Unscoped CSS rules
logo: { set: icon-park-outline, name: paint }
category: CSS
layout: snippet
parent: /linaria
description: 'Wrap the rules in `:global()` inside a `css` tag, then import the module once so the CSS ships unscoped.'
last_verified_with: "Linaria 8.4.0, WyW-in-JS 2.7.2."
created_at: 2026-12-03
updated: 2026-12-03
links:
  - title: Global styles
    url: https://github.com/callstack/linaria/blob/master/docs/BASICS.md
  - title: Linaria cheatsheet
    url: /linaria
---

## Global styles
<!-- {: .-snippets} -->

### Wrap rules in :global()
<!-- {: .-snippet} -->

```js
import { css } from '@linaria/core'

export const globals = css`
  :global() {
    html {
      box-sizing: border-box;
    }

    body {
      margin: 0;
    }
  }
`
```
<!-- {: data-highlight=":global()"} -->

**Emits the rules unscoped.** Everything inside `:global()` keeps its selector, while the rest of the tag stays class-scoped. See [Global styles](https://github.com/callstack/linaria/blob/master/docs/BASICS.md).

### Import it once
<!-- {: .-snippet} -->

#### main.jsx

```js
import './globals'
```

**Loads the stylesheet.** Import the module once from your entry file; the generated CSS lands in the app bundle. See [Global styles](https://github.com/callstack/linaria/blob/master/docs/BASICS.md).

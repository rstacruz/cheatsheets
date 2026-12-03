---
title: How to set up Linaria with Vite
link_title: Linaria with Vite
subtitle: Vite plugin and CSS extraction
logo: { set: icon-park-outline, name: paint }
category: CSS
layout: snippet
parent: /linaria
description: 'Add `wyw()` from `@wyw-in-js/vite` to the Vite `plugins` array so Linaria extracts CSS during the build.'
last_verified_with: "Linaria 8.4.0, WyW-in-JS 2.7.2, Vite 7.3.8."
created_at: 2026-12-03
updated: 2026-12-03
links:
  - title: Vite setup
    url: https://wyw-in-js.dev/bundlers/vite
  - title: Linaria cheatsheet
    url: /linaria
---

## Vite setup
<!-- {: .-snippets} -->

### Add the plugin
<!-- {: .-snippet} -->

#### vite.config.js

```js
import { defineConfig } from 'vite'
import wyw from '@wyw-in-js/vite'

export default defineConfig({
  plugins: [wyw()],
})
```
<!-- {: data-highlight="wyw()"} -->

**Registers the transform.** The plugin extracts the CSS at build time and lets Vite emit it as a stylesheet. See [Vite setup](https://wyw-in-js.dev/bundlers/vite).

### Install the packages
<!-- {: .-snippet} -->

#### Runtime

```bash
pnpm add @linaria/core @linaria/react
```

#### Plugin

```bash
pnpm add -D @wyw-in-js/vite
```

**Installs the runtime and plugin.** `@linaria/core` supplies `css`; add `@linaria/react` only when you use `styled`. See [Installation](https://github.com/callstack/linaria#installation).

### Enable TypeScript and JSX
<!-- {: .-snippet} -->

```js
wyw({
  include: ['**/*.{ts,tsx}'],
  babelOptions: {
    presets: [
      '@babel/preset-typescript',
      '@babel/preset-react',
    ],
  },
})
```
<!-- {: data-highlight="babelOptions"} -->

**Parses TSX with Babel.** Linaria evaluates files with Babel, so pass the presets that understand your syntax. See [TypeScript](https://github.com/callstack/linaria/blob/master/docs/TYPESCRIPT.md).

### Check the output
<!-- {: .-snippet} -->

```bash
ls dist/assets/*.css
```

#### Output

```text
dist/assets/index-D9Uf9lSa.css
```

**Finds the extracted stylesheet.** After `vite build`, Vite writes the CSS Linaria generated next to the JavaScript bundle. See [Vite setup](https://wyw-in-js.dev/bundlers/vite).

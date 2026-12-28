---
title: How to change the VitePress accent colour
link_title: VitePress accent colour
subtitle: Brand tokens in custom CSS
logo: { src: /assets/logos/vitepress.svg }
category: JavaScript libraries
layout: snippet
parent: /vitepress
description: "Override brand tokens such as `--vp-c-brand-1: #0d9488;` in `custom.css` and load them with `import './custom.css'` to recolour VitePress."
last_verified_at: 2026-12-28
last_verified_with: "VitePress 1.6.4, Node 26.15.1."
created_at: 2026-11-27
updated: 2026-11-28
links:
  - title: Extending the default theme
    url: https://vitepress.dev/guide/extending-default-theme
  - title: Customizing CSS
    url: https://vitepress.dev/guide/extending-default-theme#customizing-css
  - title: VitePress cheatsheet
    url: ./vitepress
---

## Colours
<!-- {: .-snippets} -->

### Load the stylesheet
<!-- {: .-snippet} -->

#### docs/.vitepress/theme/index.ts

```ts
import DefaultTheme from 'vitepress/theme'
import './custom.css'

export default {
  extends: DefaultTheme
}
```
<!-- {: data-highlight="import './custom.css'"} -->

**Loads the stylesheet,** on every page. The import pulls `custom.css` into the theme bundle; `extends` keeps the default theme as the base. See [extending the default theme](https://vitepress.dev/guide/extending-default-theme).

### Override the brand tokens
<!-- {: .-snippet} -->

#### docs/.vitepress/theme/custom.css

```css
:root {
  --vp-c-brand-1: #0d9488;
  --vp-c-brand-2: #0f766e;
  --vp-c-brand-3: #115e59;
}
```
<!-- {: data-highlight="--vp-c-brand-1"} -->

**Recolours links and buttons.** VitePress derives hover states from `--vp-c-brand-1` through `--vp-c-brand-3`. See [customizing CSS](https://vitepress.dev/guide/extending-default-theme#customizing-css).

### Tint backgrounds
<!-- {: .-snippet} -->

```css
:root {
  --vp-c-bg: #fafaf9;
  --vp-c-bg-alt: #f5f5f4;
  --vp-c-brand-soft: rgb(13 148 136 / 14%);
}
```
<!-- {: data-highlight="--vp-c-bg"} -->

**Changes page and sidebar surfaces.** `--vp-c-bg` is the page, `--vp-c-bg-alt` the sidebar and code blocks. See [CSS variables](https://vitepress.dev/guide/extending-default-theme#customizing-css).

### Dark mode
<!-- {: .-snippet} -->

```css
.dark {
  --vp-c-brand-1: #2dd4bf;
  --vp-c-bg: #1c1917;
  --vp-c-bg-alt: #292524;
}
```
<!-- {: data-highlight=".dark"} -->

**Overrides tokens there,** in dark mode only. The theme toggles a `dark` class on `<html>`, so plain `.dark` selectors win. See [dark mode](https://vitepress.dev/guide/extending-default-theme#customizing-css).

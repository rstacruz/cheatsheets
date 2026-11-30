---
title: How to use Tailwind CSS 4 in Astro
link_title: Tailwind in Astro
subtitle: Utilities with the Vite plugin
logo: { src: /assets/logos/astro.svg }
category: JavaScript frameworks
layout: snippet
parent: /astro
description: 'Put `@import "tailwindcss";` in `src/styles/global.css`, import it from a layout, and use utility classes; `astro add tailwind` installs the plugin.'
tier: t3
last_verified_with: "Astro 7.4.13, Tailwind CSS 4.3.5."
created_at: 2026-12-01
updated: 2026-12-01
links:
  - title: Styling in Astro
    url: https://docs.astro.build/en/guides/styling/#tailwind
  - title: Astro cheatsheet
    url: ./astro
---

## Tailwind
<!-- {: .-snippets} -->

### Load the utilities
<!-- {: .-snippet} -->

#### src/styles/global.css

```css
@import "tailwindcss";
```
<!-- {: data-highlight='@import "tailwindcss"'} -->

**Loads Tailwind in CSS.** Tailwind 4 configuration lives in this file, not in a JS config. See [Tailwind with Astro](https://tailwindcss.com/docs/installation/framework-guides/astro).

### Import in a layout
<!-- {: .-snippet} -->

```html
---
import '../styles/global.css'
---
<h1 class="text-3xl font-bold">Hi</h1>
```
<!-- {: data-highlight="global.css"} -->

**Applies to every page.** Pages using this layout get the generated utilities. See [Styling](https://docs.astro.build/en/guides/styling/).

### Install Tailwind
<!-- {: .-snippet} -->

```bash
npx astro add tailwind
```
<!-- {: data-highlight="astro add tailwind"} -->

**Installs the Vite plugin.** The command adds `tailwindcss` and `@tailwindcss/vite`. See [Tailwind in Astro](https://docs.astro.build/en/guides/styling/#tailwind).

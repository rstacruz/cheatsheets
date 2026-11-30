---
title: How to use Tailwind CSS 4 in Astro
link_title: Tailwind in Astro
subtitle: Utilities with the Vite plugin
logo: { src: /assets/logos/astro.svg }
category: JavaScript frameworks
layout: snippet
description: 'Run `astro add tailwind`, put `@import "tailwindcss";` in `src/styles/global.css`, and import that file from a layout; no JS config is needed.'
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

### Install Tailwind
<!-- {: .-snippet} -->

```bash
npx astro add tailwind
```
<!-- {: data-highlight="astro add tailwind"} -->

**Installs the Vite plugin.** The command adds `tailwindcss` and `@tailwindcss/vite`. See [Tailwind in Astro](https://docs.astro.build/en/guides/styling/#tailwind).

### Load the utilities
<!-- {: .-snippet} -->

#### src/styles/global.css

```css
@import "tailwindcss";
```
<!-- {: data-highlight='@import "tailwindcss"'} -->

**Loads Tailwind in CSS.** Tailwind 4 configuration lives in this file, not in a JS config. See [Tailwind with Astro](https://tailwindcss.com/docs/installation/framework-guides/astro).

### Import once in a layout
<!-- {: .-snippet} -->

```html
---
import '../styles/global.css'
---
<h1 class="text-3xl font-bold">Hi</h1>
```
<!-- {: data-highlight="font-bold"} -->

**Applies to every page.** Pages using this layout get the generated utilities. See [Styling](https://docs.astro.build/en/guides/styling/).

### Legacy Tailwind 3
<!-- {: .-snippet} -->

```bash
pnpm add -D tailwindcss@3 @astrojs/tailwind
```
<!-- {: data-highlight="@astrojs/tailwind"} -->

**For old projects only.** Tailwind 3 uses `@astrojs/tailwind`; use the Vite plugin for new work. See [Styling](https://docs.astro.build/en/guides/styling/).

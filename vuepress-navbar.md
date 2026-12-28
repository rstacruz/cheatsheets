---
title: How to configure the VuePress navbar
link_title: Configure VuePress navbar
subtitle: Links and dropdowns
logo: { src: /assets/logos/vue.svg }
category: JavaScript libraries
layout: snippet
parent: /vuepress
description: "Set `navbar` in `defaultTheme` with `text` and `link` entries to add links to the VuePress navbar."
last_verified_at: 2026-12-28
last_verified_with: "VuePress 2.0.0-rc.33, @vuepress/theme-default 2.0.0-rc.144."
created_at: 2026-11-27
updated: 2026-12-28
links:
  - title: Default theme config
    url: https://ecosystem.vuejs.press/themes/default/config.html#navbar
---

## Configuring the navbar
<!-- {: .-snippets} -->

### Add links
<!-- {: .-snippet} -->

```ts
import { defaultTheme }
  from '@vuepress/theme-default'
import { defineUserConfig } from 'vuepress'

export default defineUserConfig({
  theme: defaultTheme({
    navbar: [
      { text: 'Guide', link: '/guide/' },
      { text: 'GitHub',
        link: 'https://github.com/vuepress' },
    ],
  }),
})
```
<!-- {: data-highlight="navbar:"} -->

**Adds navbar links.** External links open in a new tab; add `noIcon: true` to hide the external-link icon. See [navbar](https://ecosystem.vuejs.press/themes/default/config.html#navbar).

### Add a dropdown
<!-- {: .-snippet} -->

```ts
theme: defaultTheme({
  navbar: [
    { text: 'More', items: [
      { text: 'GitHub',
        link: 'https://github.com/vuepress' },
      { text: 'Guide', link: '/guide/' },
    ] },
  ],
})
```
<!-- {: data-highlight="items:"} -->

**Groups links under a menu.** An item with `items` renders a dropdown; nest another `items` array to add a labelled column. See [navbar items](https://ecosystem.vuejs.press/themes/default/config.html#navbar).

### Highlight a section
<!-- {: .-snippet} -->

```ts
navbar: [
  { text: 'Guide', link: '/guide/',
    activeMatch: '^/guide/' },
]
```
<!-- {: data-highlight="activeMatch"} -->

**Keeps the item active.** `activeMatch` is a regex that overrides the default subpath activation; set `exact: true` to require an exact match. See [navbar](https://ecosystem.vuejs.press/themes/default/config.html#navbar).

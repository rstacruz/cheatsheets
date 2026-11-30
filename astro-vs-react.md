---
title: 'Astro vs React: which should you use?'
link_title: Astro vs React
subtitle: Static pages, interactive islands
logo: { src: /assets/logos/astro.svg }
category: JavaScript frameworks
layout: snippet
description: 'Astro ships no JavaScript by default; add React only for interactive islands with `client:load`, and keep content pages static.'
tier: t3
last_verified_with: "Astro 7.4.13, @astrojs/react 7.1.9."
created_at: 2026-12-01
updated: 2026-12-01
links:
  - title: Framework components
    url: https://docs.astro.build/en/guides/framework-components/
  - title: Astro cheatsheet
    url: ./astro
---

## Choose
<!-- {: .-snippets} -->

### Start with .astro
<!-- {: .-snippet} -->

```html
---
const title = 'Blog'
---
<h1>{title}</h1>
```
<!-- {: data-highlight="<h1>"} -->

**Ships zero JavaScript.** `.astro` renders HTML at build time by default. See [Astro components](https://docs.astro.build/en/basics/astro-components/).

### Add an island
<!-- {: .-snippet} -->

```html
---
import Counter from '../components/Counter.jsx'
---
<Counter client:load />
```
<!-- {: data-highlight="client:load"} -->

**Hydrates one component.** React needs a `client:*` directive to become interactive. See [Framework components](https://docs.astro.build/en/guides/framework-components/).

### Pick per component
<!-- {: .-snippet} -->

#### Static

```html
<BlogPost />
```

#### Interactive

```html
<Counter client:load />
```

**Both can share a page.** Each island hydrates on its own. See [Islands](https://docs.astro.build/en/concepts/islands/).

### Pass Astro markup via slots
<!-- {: .-snippet} -->

```html
<ReactWrapper>
  <h2 slot="title">From Astro</h2>
</ReactWrapper>
```
<!-- {: data-highlight='slot="title"'} -->

**Slots bridge the boundary.** `.astro` files cannot be imported into `.jsx`; slot them from a page. See [Framework components](https://docs.astro.build/en/guides/framework-components/).

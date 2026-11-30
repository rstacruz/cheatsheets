---
title: How to use slots and children in Astro
link_title: Astro slots and children
subtitle: Default, named and fallback content
logo: { src: /assets/logos/astro.svg }
category: JavaScript frameworks
layout: snippet
parent: /astro
description: 'Use `<slot />` for default children, `<slot name="head" />` for named content, markup inside a slot as fallback, and `Astro.slots.has()` to check it.'
tier: t3
last_verified_with: "Astro 7.4.13."
created_at: 2026-12-01
updated: 2026-12-01
links:
  - title: Astro components
    url: https://docs.astro.build/en/basics/astro-components/
  - title: Astro cheatsheet
    url: ./astro
---

## Slots
<!-- {: .-snippets} -->

### Render children
<!-- {: .-snippet} -->

```html
<div class="box">
  <slot />
</div>
```
<!-- {: data-highlight="<slot />"} -->

**Renders the children.** `.astro` uses `<slot />` rather than a `children` prop. See [Slots](https://docs.astro.build/en/basics/astro-components/).

### Target a named slot
<!-- {: .-snippet} -->

```html
<Card>
  <h2 slot="title">News</h2>
  <p>Body</p>
</Card>
```
<!-- {: data-highlight='slot="title"'} -->

**Routes content by name.** The element fills `<slot name="title" />` in the component. See [Named slots](https://docs.astro.build/en/basics/astro-components/).

### Supply a fallback
<!-- {: .-snippet} -->

```html
<slot name="title">Untitled</slot>
```
<!-- {: data-highlight="Untitled"} -->

**Renders when nothing is passed.** Markup inside a slot is the fallback. See [Fallback content](https://docs.astro.build/en/basics/astro-components/).

### Check a slot
<!-- {: .-snippet} -->

```html
---
const hasAside = Astro.slots.has('aside')
---
{hasAside && (
  <aside><slot name="aside" /></aside>
)}
```
<!-- {: data-highlight="Astro.slots.has"} -->

**Tests supplied content.** `Astro.slots.render()` returns `Promise<string>`. See [Slots](https://docs.astro.build/en/basics/astro-components/).

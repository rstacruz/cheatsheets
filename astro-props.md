---
title: How to pass props to an Astro component
link_title: Astro component props
subtitle: Typed values and defaults
logo: { src: /assets/logos/astro.svg }
category: JavaScript frameworks
layout: snippet
parent: /astro
description: 'Pass values as attributes, read them with `Astro.props`, type them with `interface Props`, and spread objects with `<Card {...data} />`.'
tier: t3
last_verified_with: "Astro 7.4.13."
created_at: 2026-12-01
updated: 2026-12-01
links:
  - title: Component props
    url: https://docs.astro.build/en/basics/astro-components/#component-props
  - title: Astro cheatsheet
    url: ./astro
---

## Props
<!-- {: .-snippets} -->

### Pass values
<!-- {: .-snippet} -->

```html
---
import Card from '../components/Card.astro'
---
<Card title="Posts" count={3} />
```
<!-- {: data-highlight="<Card"} -->

**Passes values as attributes.** Strings are quoted; expression values use braces. See [Component props](https://docs.astro.build/en/basics/astro-components/#component-props).

### Type the props
<!-- {: .-snippet} -->

```html
---
interface Props {
  title: string
  count?: number
}
const { title, count = 0 } = Astro.props
---
```
<!-- {: data-highlight="interface Props"} -->

**Types the component API.** A local `Props` interface is picked up without an export. See [Component props](https://docs.astro.build/en/basics/astro-components/#component-props).

### Read props in a layout
<!-- {: .-snippet} -->

```html
---
const { title } = Astro.props
---
<title>{title}</title>
```
<!-- {: data-highlight="const { title }"} -->

**Works in layouts too.** A layout reads props the same way as any component. See [Layouts](https://docs.astro.build/en/basics/layouts/).

### Keep island props serializable
<!-- {: .-snippet} -->

```html
---
import Chart from '../components/Chart.jsx'
---
<Chart client:load data={{ label: 'Views' }} />
```
<!-- {: data-highlight="data={{ label: 'Views' }}"} -->

**Plain values cross the boundary.** Functions cannot be passed to hydrated components. See [Framework components](https://docs.astro.build/en/guides/framework-components/).

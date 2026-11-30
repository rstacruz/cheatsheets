---
title: How to create an Astro component
link_title: Create Astro components
subtitle: HTML templates, zero client JS
logo: { src: /assets/logos/astro.svg }
category: JavaScript frameworks
layout: snippet
parent: /astro
description: 'Put TypeScript in a `---` fence above an HTML template; `.astro` scopes `<style>` and ships no client JavaScript.'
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

## Components
<!-- {: .-snippets} -->

### Create a component
<!-- {: .-snippet} -->

#### src/components/Greet.astro

```html
---
const { name = 'Astronaut' } = Astro.props
---
<h1>Hello, {name}!</h1>
```
<!-- {: data-highlight="Astro.props"} -->

**Runs on the server.** Frontmatter is TypeScript; the template is HTML with `{}` expressions. See [Astro components](https://docs.astro.build/en/basics/astro-components/).

### Use a component in a page
<!-- {: .-snippet} -->

```html
---
import Greet from '../components/Greet.astro'
---
<Greet name="Ada" />
```
<!-- {: data-highlight="<Greet"} -->

**Imports a component.** Paths are relative to the importing file. See [Using components](https://docs.astro.build/en/basics/astro-components/#using-components).

### Scope CSS
<!-- {: .-snippet} -->

```html
<h1 class="title">Hi</h1>

<style>
  .title { color: teal; }
</style>
```
<!-- {: data-highlight="<style>"} -->

**Scopes styles automatically.** Astro adds a unique attribute; `is:global` opts out. See [Styling](https://docs.astro.build/en/guides/styling/).

### Use a dynamic tag
<!-- {: .-snippet} -->

```html
---
const Tag = 'h2'
---
<Tag>Dynamic heading</Tag>
```
<!-- {: data-highlight="<Tag>"} -->

**Capitalized variables become tags.** `client:*` directives do not work on dynamic tags. See [Dynamic tags](https://docs.astro.build/en/reference/astro-syntax/#dynamic-tags).

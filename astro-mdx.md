---
title: How to use components in Astro Markdown and MDX
link_title: Components in Astro Markdown
subtitle: Frontmatter layouts and MDX imports
logo: { src: /assets/logos/astro.svg }
category: JavaScript frameworks
layout: snippet
parent: /astro
description: 'Import components in `.mdx` files and render them in content; enable support with `npx astro add mdx`, or use `layout:` in `.md` frontmatter.'
tier: t3
last_verified_with: "Astro 7.4.13."
created_at: 2026-12-01
updated: 2026-12-01
links:
  - title: MDX integration
    url: https://docs.astro.build/en/guides/integrations-guide/mdx/
  - title: Astro cheatsheet
    url: ./astro
---

## Markdown
<!-- {: .-snippets} -->

### Import a component
<!-- {: .-snippet} -->

```md
---
title: Hello
---
import Button from '../components/Button.astro'

# {frontmatter.title}

<Button>Read more</Button>
```
<!-- {: data-highlight="<Button>"} -->

**Renders components in content.** Frontmatter values are available as `frontmatter`. See [MDX](https://docs.astro.build/en/guides/integrations-guide/mdx/).

### Enable MDX
<!-- {: .-snippet} -->

```bash
npx astro add mdx
```
<!-- {: data-highlight="astro add mdx"} -->

**Installs the integration.** `.md` cannot import components; `.mdx` supports imports and JSX expressions. See [MDX](https://docs.astro.build/en/guides/integrations-guide/mdx/).

### Wrap a Markdown page
<!-- {: .-snippet} -->

```md
---
layout: ../layouts/Post.astro
title: Hello
---
# Hello
```
<!-- {: data-highlight="layout:"} -->

**Adds a page shell.** The layout reads `frontmatter` and renders the body in `<slot />`. See [Markdown content](https://docs.astro.build/en/guides/markdown-content/).

### Override HTML tags
<!-- {: .-snippet} -->

```md
export const components = { h1: Heading }

# Styled heading
```
<!-- {: data-highlight="components ="} -->

**Maps tags to components.** Exported `components` replaces matching MDX elements. See [MDX](https://docs.astro.build/en/guides/integrations-guide/mdx/).

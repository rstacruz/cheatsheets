---
title: How to install a Lume theme
link_title: Lume theme install
subtitle: Scaffold with a ready theme
logo: { src: /assets/logos/lume.svg }
category: JavaScript frameworks
layout: snippet
parent: /lume
description: 'Run `npm create lume@latest my-blog -- --theme=@lumeland/theme-simple-blog` to scaffold a site with the Simple Blog theme installed.'
last_verified_with: "Lume 4.0.3, @lumeland/theme-simple-blog 2.0.3, Node 26.15.0."
created_at: 2026-12-13
updated: 2026-12-13
links:
  - title: Themes
    url: https://lume.land/themes/
  - title: Lume cheatsheet
    url: ./lume
---

## Themes
<!-- {: .-snippets} -->

### Scaffold with a theme
<!-- {: .-snippet} -->

```bash
# create a themed site
npm create lume@latest my-blog \
  -- --theme=@lumeland/theme-simple-blog
```
<!-- {: data-highlight="--theme=@lumeland/theme-simple-blog"} -->

```bash
# serve it locally
cd my-blog && npm run serve
```

**Installs the theme package.** Setup copies starter content such as `_data.yml`, `posts/hello-world.md` and `404.md`, then serves at `http://localhost:3000`. With pnpm or yarn, drop the extra `--`. See [Simple Blog theme](https://lume.land/theme/simple-blog/).

### Customize the theme data
<!-- {: .-snippet} -->

#### _data.yml

```yaml
lang: en
metas:
  site: Blog name
  description: A short description
```
<!-- {: data-highlight="lang:; site:; description:"} -->

**Edits site-wide settings.** The theme reads its title, description and menus from `_data.yml`; add posts as Markdown files in `posts/`. See [Simple Blog theme](https://lume.land/theme/simple-blog/).

### Scaffold another theme
<!-- {: .-snippet} -->

```bash
npm create lume@latest my-site \
  -- --theme=@lumeland/theme-simple-me
```
<!-- {: data-highlight="--theme=@lumeland/theme-simple-me"} -->

**Swaps the starter theme.** Official themes also include Simple Wiki (`@lumeland/theme-simple-wiki`), Tech CV (`@lumeland/theme-tech-cv`) and Emergency Site (`lume-theme-emergency-site`). See [Themes](https://lume.land/themes/).

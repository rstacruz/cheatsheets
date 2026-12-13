---
title: Lume
subtitle: Static site generator for Node
logo: { src: /assets/logos/lume.svg }
category: JavaScript frameworks
tier: t2
created_at: 2026-12-13
updated: 2026-12-13
last_verified_at: 2026-12-13
last_verified_with: "Lume 4.0.3, @lumeland/theme-simple-blog 2.0.3, Node 26.15.0."
fragments:
  - "npm create lume"
  - "npm run serve"
  - "npm run build"
  - "_config.ts"
  - "@lumeland/lume"
  - "site.use("
  - "lume build -s"
  - "--port=8000"
  - "_includes/"
  - "{{ content }}"
  - "layout.vto"
  - "search.pages("
  - "_data.yml"
  - "prettyUrls"
  - "simple-blog"
  - "LUME_DRAFTS"
keywords:
  - Lume 4
  - "@lumeland/lume"
  - _config.ts
  - Vento layouts
  - Lume plugins
  - Lume themes
  - migrate Deno to Node
intro: |
  [Lume](https://lume.land) is a static site generator for Node 24+: Markdown pages, Vento layouts, plugins in `_config.ts`, and npm themes. This reference covers Lume 4.
links:
  - title: Documentation
    url: https://lume.land/docs/overview/installation/
  - title: Command line usage
    url: https://lume.land/docs/overview/command-line/
  - title: Plugins
    url: https://lume.land/plugins/
  - title: Migrate to Lume 4
    url: https://lume.land/docs/advanced/migrate-to-lume4/
---

## Quick start
<!-- {: .-three-column} -->

### Install

```bash
npm create lume@latest my-site
cd my-site
npm run serve
```

Needs Node 24 LTS or newer. The prompt picks plugins (Tab to select, Enter to confirm) and an optional CMS, and creates `_config.ts`, `package.json`, `tsconfig.json` and `index.md`. `--js` writes `_config.js` instead.

See: [Installation](https://lume.land/docs/overview/installation/)

### Serve locally

```bash
npm run serve
```
<!-- {: data-highlight="npm run serve"} -->

```bash
# serve on port 8000
npm run serve -- --port=8000
```

Builds to `_site/`, watches sources and live-reloads at `http://localhost:3000`. Draft pages are included while serving.

See: [Command line usage](https://lume.land/docs/overview/command-line/)

### Build

```bash
npm run build
```
<!-- {: data-highlight="npm run build"} -->

Writes `_site/`. `--dest=dist` changes the output folder; `--watch` rebuilds on change without starting a server.

See: [The _config file](https://lume.land/docs/configuration/config-file/)

### Create a page

```md
---
title: About
---
# About us

Our story.
```

`about.md` builds to `/about/` with pretty URLs. Subfolders mirror in the output, so `posts/hello.md` becomes `/posts/hello/`.

See: [Page files](https://lume.land/docs/creating-pages/page-files/)

## Pages and layouts
<!-- {: .-three-column} -->

### Add a layout

#### _includes/layout.vto

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>{{ title }}</title>
  </head>
  <body>
    {{ content }}
  </body>
</html>
```
<!-- {: data-highlight="{{ content }}"} -->

#### index.md

```md
---
layout: layout.vto
---
# Hello world
```
<!-- {: data-highlight="layout: layout.vto"} -->

`layout` is relative to `_includes/`. Vento (`.vto`) is the default engine; a layout can wrap another by setting `layout` in its own frontmatter.

See: [Layouts](https://lume.land/docs/creating-pages/layouts/)

### Page data

```yaml
---
title: Hello world
date: 2026-12-13
tags: [post, ssg]
draft: false
url: /hello/
---
```
<!-- {: data-highlight="date:; draft:; url:"} -->

Frontmatter is YAML on the page. `date` defaults to the file creation date, `draft: true` pages are skipped unless drafts are enabled, and `url` overrides the output path.

See: [Page data](https://lume.land/docs/creating-pages/page-data/)

### Shared data

#### _data.yml

```yaml
layout: layouts/main.vto
siteName: My site
```

#### index.md

```md
---
title: This is my website
---
# Hello world
```

A `_data.*` file applies to its folder and below; page frontmatter overrides it. `tags` merge instead of overriding.

See: [Shared data](https://lume.land/docs/creating-pages/shared-data/)

### Tags and search

#### Tag a page

```yaml
---
title: A post about generators
tags: [post, ssg]
---
```

#### List tagged pages

```html
<ul>
  {{ for post of search.pages("post") }}
  <li>{{ post.title }}</li>
  {{ /for }}
</ul>
```
<!-- {: data-highlight="search.pages("} -->

`search` is built in. A space-separated query matches pages with all tags, so `search.pages("post ssg")` needs both.

See: [Tags](https://lume.land/docs/creating-pages/tags/)

## Configuration

### Site options
<!-- {: .-full-width} -->

```ts
import lume from "@lumeland/lume";

const site = lume({
  dest: "./dist",
  location: new URL("https://example.com"),
  server: { port: 8000 },
});

export default site;
```
<!-- {: data-highlight="dest:; location:; server:"} -->

#### Options

| Option           | Default  | Meaning                              |
| ---------------- | -------- | ------------------------------------ |
| `src`            | `.`      | Source folder, e.g. `./src`          |
| `dest`           | `_site`  | Build output folder                  |
| `location`       | —        | Public URL for absolute links        |
| `prettyUrls`     | `true`   | `/about/` instead of `/about.html`   |
| `server.port`    | `3000`   | Dev server port                      |
| `server.page404` | `/404.html` | Page shown for missing URLs       |
| `server.open`    | `false`  | Open the site in a browser on serve |

`location` is ignored by the dev server, which always uses `localhost`; pass `--location` to `serve` to override it.

See: [The _config file](https://lume.land/docs/configuration/config-file/)

### Add a plugin

#### Install

```bash
npm install @lumeland/plugin-svgo
```
<!-- {: data-highlight="@lumeland/plugin-svgo"} -->

#### _config.ts

```ts
import svgo from "@lumeland/plugin-svgo";

const site = lume();

site.use(svgo());

export default site;
```
<!-- {: data-highlight="site.use("} -->

#### Common plugins

| Plugin                                     | Purpose                     |
| ------------------------------------------ | --------------------------- |
| `@lumeland/plugin-esbuild`                 | Transpile and bundle assets |
| `@lumeland/plugin-lightningcss`            | Minify and prefix CSS       |
| `@lumeland/plugin-sitemap`                 | Generate `sitemap.xml`      |
| `@lumeland/plugin-feed`                    | Generate Atom and JSON feeds |
| ---                                        | ---                         |
| `@lumeland/plugin-redirects`               | Redirects and middleware    |
| `@lumeland/plugin-compress`                | Brotli and gzip compression |
| `@lumeland/plugin-pagefind`                | Search index and UI         |
| `@lumeland/plugin-metas`                   | Meta tags for SEO           |

Each plugin is its own `@lumeland/plugin-*` package in Lume 4; install it, then enable it with `site.use()`.

See: [Install plugins](https://lume.land/docs/configuration/install-plugins/)

### Add files and data

```ts
site.add("/styles.css");
site.ignore("README.md", "CHANGELOG.md");
site.data("siteName", "My site");
```
<!-- {: data-highlight="site.add(; site.ignore(; site.data("} -->

Files starting with `_` or `.` are ignored unless added; `_includes/` holds layouts. `site.data()` sets globals for pages and layouts, and `ignore()` also accepts a predicate function.

See: [Add files](https://lume.land/docs/configuration/add-files/), [Ignore files](https://lume.land/docs/configuration/ignore-files/)

## Themes
<!-- {: .-three-column} -->

### Install a theme

```bash
npm create lume@latest my-blog \
  -- --theme=@lumeland/theme-simple-blog
```
<!-- {: data-highlight="--theme=@lumeland/theme-simple-blog"} -->

Scaffolds a site with the theme installed and its setup run. With `pnpm` or `yarn`, drop the extra `--`. Official themes: Simple Blog, Simple Me, Simple Wiki, Tech CV and Emergency Site.

See: [Themes](https://lume.land/themes/)

### Customize a theme

#### _data.yml

```yaml
lang: en
home:
  welcome: Hello, I write stuff.
metas:
  site: Blog name
  description: A short description
```
<!-- {: data-highlight="lang:; welcome:; site:; description:"} -->

Theme setup creates `_data.yml`, `posts/` and `404.md`. Edit `_data.yml` for titles and menus, and add posts as Markdown in `posts/`.

See: [Simple Blog theme](https://lume.land/theme/simple-blog/)

## CLI reference

### Build flags
<!-- {: .-full-width} -->

| Flag                   | Description                            |
| ---------------------- | -------------------------------------- |
| `-s, --serve`          | Build, watch and serve at `localhost`  |
| `-p, --port <number>`  | Server port (default `3000`)           |
| `--hostname <host>`    | Server hostname (default `localhost`)  |
| `-o, --open`           | Open the site in a browser             |
| ---                    | ---                                    |
| `--dest <folder>`      | Output folder (default `_site`)        |
| `--src <folder>`       | Source folder (default `./`)           |
| `--location <url>`     | Public URL for absolute links          |
| `-w, --watch`          | Rebuild on change, without serving     |
| ---                    | ---                                    |
| `--dry-run`            | Build in memory; write nothing (CI)    |
| `-i, --inspect`        | Start a Node inspector server          |
| `--config <file>`      | Config file path                       |

Scaffolded scripts map to the binary: `serve` is `lume build -s` and `build` is `lume build`. Run `npx lume -h` for help.

See: [Command line usage](https://lume.land/docs/overview/command-line/)

### Environment variables

| Variable           | Effect                                        |
| ------------------ | --------------------------------------------- |
| `LUME_DRAFTS`      | `true` also builds `draft: true` pages        |
| `LUME_LOGS`        | Log level, e.g. `critical` to keep output small |
| `LUME_NOCACHE`     | `true` disables the `_cache` folder           |
| `LUME_CONCURRENCY` | Concurrent build operations (default `200`)   |

Drafts build by default in serve mode; set `LUME_DRAFTS=true` explicitly for production builds that include them.

See: [Environment variables](https://lume.land/docs/configuration/env-variables/)

### Run an archetype

```bash
npx lume run <archetype>
```
<!-- {: data-highlight="lume run"} -->

Archetypes are site automation tasks defined in the project, for example theme setup scripts. `lume -h` lists the build and run commands.

See: [Command line usage](https://lume.land/docs/overview/command-line/)

## Deploy

### Publish _site

| Build command                         | Publish | Hosts                                |
| ------------------------------------- | ------- | ------------------------------------ |
| `npm run build`                       | `_site` | Netlify, Vercel, Cloudflare Pages    |
| `npm run build -- --dest=public`      | `public` | GitLab Pages                        |

Any static host works the same way: run the build, publish the output folder.

See: [Deployment](https://lume.land/docs/advanced/deployment/)

### Deploy with rsync

```bash
# build and upload _site/
npm run build && rsync -r _site/ user@my-site.com:~/www
```
<!-- {: data-highlight="rsync -r"} -->

Add it as a `deploy` script in `package.json` and run `npm run deploy` to build and upload in one step.

See: [Deployment](https://lume.land/docs/advanced/deployment/)

## Migrate from Deno

### Automatic migration

```bash
npm create lume@latest .
```
<!-- {: data-highlight="npm create lume"} -->

Run it in a Lume 3 folder: it detects `deno.json` plus `_config.ts`, writes `package.json` and `tsconfig.json`, installs detected dependencies and rewrites imports. Migration may be incomplete — build and finish by hand. Deno files stay.

See: [Migrate to Lume 4](https://lume.land/docs/advanced/migrate-to-lume4/)

### Manual import changes

#### Lume 3 (Deno)

```ts
import lume from "lume/mod.ts";
import basePath from "lume/plugins/base_path.ts";

const site = lume();
site.use(basePath());
```

#### Lume 4 (Node)

```ts
import lume from "@lumeland/lume";
import basePath from "@lumeland/plugin-base-path";

const site = lume();
site.use(basePath());
```
<!-- {: data-highlight="@lumeland/lume; @lumeland/plugin-base-path"} -->

#### Task and dependency changes

| Lume 3 (Deno)               | Lume 4 (Node)                       |
| --------------------------- | ----------------------------------- |
| `deno task serve`           | `npm run serve`                     |
| `deno.json` imports         | `package.json` dependencies         |
| `lume/plugins/base_path.ts` | `@lumeland/plugin-base-path`        |

Underscores become hyphens in plugin names. Not ported: `attributes`, `fff`, `decap-cms`. The CMS needs `@lumeland/cms` with `@lumeland/plugin-cms` enabled explicitly.

See: [Migrate to Lume 4](https://lume.land/docs/advanced/migrate-to-lume4/)

## Also see

- [How to install Lume](./lume-install)
- [How to configure Lume with _config.ts](./lume-config)
- [How to install a Lume theme](./lume-theme)
- [How to migrate Lume from Deno to Node](./lume-migrate-deno)
- [Jekyll cheatsheet](./jekyll)
- [Astro CLI commands](./astro-cli)
- [VitePress cheatsheet](./vitepress)
- [Bun cheatsheet](./bun)
<!-- {: .-also-see} -->

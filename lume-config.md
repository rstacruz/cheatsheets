---
title: How to configure Lume with _config.ts
link_title: Lume _config.ts
subtitle: Options, plugins and data
logo: { src: /assets/logos/lume.svg }
category: JavaScript frameworks
layout: snippet
parent: /lume
description: 'Create `_config.ts` with `import lume from "@lumeland/lume"`, call `lume({...})`, add plugins with `site.use()`, and export the site.'
last_verified_with: "Lume 4.0.3, @lumeland/plugin-svgo 1.0.0, Node 26.15.0."
created_at: 2026-12-13
updated: 2026-12-13
links:
  - title: The _config file
    url: https://lume.land/docs/configuration/config-file/
  - title: Lume cheatsheet
    url: ./lume
---

## Configure
<!-- {: .-snippets} -->

### Start with a minimal config
<!-- {: .-snippet} -->

```ts
import lume from "@lumeland/lume";

const site = lume();

export default site;
```
<!-- {: data-highlight="lume()"} -->

**Creates the site instance.** The scaffolded `_config.ts` is this minimal shape; every option and plugin hangs off `lume()` and `site.use()`. See [The _config file](https://lume.land/docs/configuration/config-file/).

### Set folders, URL and port
<!-- {: .-snippet} -->

```ts
const site = lume({
  src: "./src",
  dest: "./dist",
  location: new URL("https://example.com"),
  server: { port: 8000 },
});
```
<!-- {: data-highlight="src:; dest:; location:; server:"} -->

**Moves sources and output.** `src` defaults to `.` and `dest` to `_site/`; `location` sets the public URL for absolute links, and the dev server still uses `localhost`. See [The _config file](https://lume.land/docs/configuration/config-file/).

### Add a plugin
<!-- {: .-snippet} -->

#### Install

```bash
npm install @lumeland/plugin-svgo
```
<!-- {: data-highlight="@lumeland/plugin-svgo"} -->

#### _config.ts

```ts
import lume from "@lumeland/lume";
import svgo from "@lumeland/plugin-svgo";

const site = lume();
site.use(svgo());
```
<!-- {: data-highlight="site.use("} -->

**Enables one plugin package.** Lume 4 plugins are separate `@lumeland/plugin-*` npm packages; install the package, import it, then enable it with `site.use()`. See [Install plugins](https://lume.land/docs/configuration/install-plugins/).

### Add files, ignore paths and data
<!-- {: .-snippet} -->

```ts
import lume from "@lumeland/lume";

const site = lume();
site.add("/styles.css");
site.ignore("README.md");
site.data("siteName", "My site");
```
<!-- {: data-highlight="site.add(; site.ignore(; site.data("} -->

**Includes assets and globals.** `site.add()` includes ignored `_` files, `site.ignore()` excludes paths, and `site.data()` sets variables every page can use. See [Add files](https://lume.land/docs/configuration/add-files/).

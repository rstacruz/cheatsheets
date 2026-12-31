---
title: How to install Lume
link_title: Lume install
subtitle: Scaffold a Node site
logo: { src: /assets/logos/lume.svg }
category: JavaScript frameworks
layout: snippet
parent: /lume
description: 'Run `npm create lume@latest my-site`, then `npm run serve` in `my-site/`; Node 24 LTS or newer is required.'
last_verified_with: "Lume 4.0.3, create-lume 1.0.5, Node 26.15.0."
created_at: 2026-12-13
updated: 2026-12-13
links:
  - title: Installation
    url: https://lume.land/docs/overview/installation/
  - title: Lume cheatsheet
    url: ./lume
---

## Install
<!-- {: .-snippets} -->

### Create a project
<!-- {: .-snippet} -->

```bash
# create the site
npm create lume@latest my-site
```
<!-- {: data-highlight="npm create lume"} -->

```bash
# start the dev server
cd my-site && npm run serve
```
<!-- {: data-highlight="npm run serve"} -->

**Scaffolds and serves locally.** Node 24 LTS or newer is required. Files: `_config.ts`, `package.json`, `tsconfig.json`, `index.md`. The prompt picks plugins and an optional CMS; choose none for the minimal config. See [Installation](https://lume.land/docs/overview/installation/).

### Use JavaScript or a source folder
<!-- {: .-snippet} -->

```bash
# write _config.js instead of _config.ts
npm create lume@latest my-site -- --js
```
<!-- {: data-highlight="--js"} -->

```bash
# put sources in ./src
npm create lume@latest my-site -- --src=src
```
<!-- {: data-highlight="--src=src"} -->

**Writes `_config.js` or sets `src`.** `--js` swaps the config file; `--src` sets the source folder in `_config.ts`. With pnpm or yarn, drop the extra `--`. See [Installation](https://lume.land/docs/overview/installation/).

### Check the version
<!-- {: .-snippet} -->

```bash
npx lume --version
```
<!-- {: data-highlight="npx lume --version"} -->

**Prints the CLI version.** Run it inside the project after installing; `npx lume -h` lists the `build` and `run` commands. See [Command line usage](https://lume.land/docs/overview/command-line/).

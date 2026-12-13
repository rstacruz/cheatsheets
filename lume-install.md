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

**Scaffolds and serves locally.** Node 24 LTS or newer is required. The project gets `_config.ts`, `package.json`, `tsconfig.json` and an `index.md` hello world, served at `http://localhost:3000`. See [Installation](https://lume.land/docs/overview/installation/).

### Pick plugins at the prompt
<!-- {: .-snippet} -->

```bash
npm create lume@latest my-site
```

**Chooses plugins interactively.** Tab selects plugins, Enter confirms, then a prompt asks about setting up Lume CMS. Choose none to get the minimal `_config.ts`. See [Installation](https://lume.land/docs/overview/installation/).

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

**Writes `_config.js`.** `--src` sets the source folder recorded in `_config.ts`; with pnpm or yarn, drop the extra `--`. See [Installation](https://lume.land/docs/overview/installation/).

### Check the version
<!-- {: .-snippet} -->

```bash
npx lume --version
```
<!-- {: data-highlight="npx lume --version"} -->

**Prints the CLI version.** Run it inside the project after installing; `npx lume -h` lists the `build` and `run` commands. See [Command line usage](https://lume.land/docs/overview/command-line/).

### Upgrade Lume
<!-- {: .-snippet} -->

```bash
npm update @lumeland/lume
```
<!-- {: data-highlight="npm update @lumeland/lume"} -->

**Updates within the declared range.** Re-run `npm update` with a plugin name such as `@lumeland/plugin-svgo` to upgrade plugins the same way. See [Installation](https://lume.land/docs/overview/installation/).

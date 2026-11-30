---
title: How to run the Astro CLI
link_title: Astro CLI commands
subtitle: Dev server, build and checks
logo: { src: /assets/logos/astro.svg }
category: JavaScript frameworks
layout: snippet
parent: /astro
description: 'Run `astro dev` for HMR on port 4321, `astro build` to write `dist/`, and `astro preview` to serve it locally.'
tier: t3
last_verified_with: "Astro 7.4.13."
created_at: 2026-12-01
updated: 2026-12-01
links:
  - title: CLI reference
    url: https://docs.astro.build/en/reference/cli-reference/
  - title: Astro cheatsheet
    url: ./astro
---

## Commands
<!-- {: .-snippets} -->

### Start the dev server
<!-- {: .-snippet} -->

```bash
astro dev
```
<!-- {: data-highlight="astro dev"} -->

**Serves locally with HMR.** Port 4321 is the default; `--host` exposes the server on the LAN. See [astro dev](https://docs.astro.build/en/reference/cli-reference/#astro-dev).

### Build and preview
<!-- {: .-snippet} -->

```bash
# build into dist/
astro build
```

<!-- {: data-highlight="astro build"} -->
```bash
# serve the build
astro preview
```
<!-- {: data-highlight="astro preview"} -->

**Writes a static site.** `build` outputs `dist/`; `preview` serves that folder locally. See [astro build](https://docs.astro.build/en/reference/cli-reference/#astro-build).

### Check and sync
<!-- {: .-snippet} -->

```bash
# verify types
npx astro check
```
<!-- {: data-highlight="astro check"} -->

```bash
# generate Astro types
npx astro sync
```
<!-- {: data-highlight="astro sync"} -->

**Catches type errors.** `check` needs `@astrojs/check` and TypeScript 5 or 6; `sync` regenerates `.astro/types.d.ts`. See [astro check](https://docs.astro.build/en/reference/cli-reference/#astro-check).

### Add an integration
<!-- {: .-snippet} -->

```bash
npx astro add mdx
```
<!-- {: data-highlight="astro add mdx"} -->

**Adds and configures the integration.** The command adds dependencies and edits Astro's config files. See [astro add](https://docs.astro.build/en/reference/cli-reference/#astro-add).

### Run in the background
<!-- {: .-snippet} -->

```bash
astro dev --background
```
<!-- {: data-highlight="--background"} -->

**Runs detached.** Use `astro dev status`, `logs --follow` and `stop` to inspect or end it. See [astro dev](https://docs.astro.build/en/reference/cli-reference/#astro-dev).

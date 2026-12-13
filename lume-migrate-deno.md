---
title: How to migrate a Lume site from Deno to Node
link_title: Migrate Lume Deno to Node
subtitle: Imports, tasks and scripts
logo: { src: /assets/logos/lume.svg }
category: JavaScript frameworks
layout: snippet
parent: /lume
description: 'Run `npm create lume@latest .` in a Lume 3 folder to rewrite imports to `@lumeland/lume` and `@lumeland/plugin-*` npm packages.'
last_verified_with: "Lume 4.0.3, Node 26.15.0."
created_at: 2026-12-13
updated: 2026-12-13
links:
  - title: Migrate to Lume 4
    url: https://lume.land/docs/advanced/migrate-to-lume4/
  - title: Lume cheatsheet
    url: ./lume
---

## Migrate
<!-- {: .-snippets} -->

### Run the automatic migration
<!-- {: .-snippet} -->

```bash
npm create lume@latest .
```
<!-- {: data-highlight="npm create lume"} -->

**Rewrites a Deno project.** Run it in a Lume 3 folder; it writes `package.json` and `tsconfig.json` and rewrites imports. Migration may be incomplete — run the build and finish remaining changes by hand. See [Migrate to Lume 4](https://lume.land/docs/advanced/migrate-to-lume4/).

### Rewrite imports manually
<!-- {: .-snippet} -->

#### Lume 3 (Deno)

```ts
import lume from "lume/mod.ts";
import basePath from
  "lume/plugins/base_path.ts";
```

#### Lume 4 (Node)

```ts
import lume from "@lumeland/lume";
import basePath from
  "@lumeland/plugin-base-path";
```
<!-- {: data-highlight="@lumeland/lume; @lumeland/plugin-base-path"} -->

**Swaps specifiers to npm packages.** The core is `@lumeland/lume` and each plugin moves to `@lumeland/plugin-<name>`, with underscores becoming hyphens. Plugins `attributes`, `fff` and `decap-cms` were not ported. See [Migrate to Lume 4](https://lume.land/docs/advanced/migrate-to-lume4/).

### Replace Deno tasks with npm scripts
<!-- {: .-snippet} -->

#### package.json

```json
{
  "scripts": {
    "serve": "lume build -s",
    "build": "lume build"
  }
}
```
<!-- {: data-highlight="lume build -s"} -->

**Runs tasks through npm.** `deno task serve` becomes `npm run serve`; with pnpm the shorter `pnpm serve` works too. See [Command line usage](https://lume.land/docs/overview/command-line/).

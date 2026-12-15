---
title: How to build TypeScript with Rollup
link_title: Rollup with TypeScript
subtitle: Compile TypeScript with declarations
logo: { src: /assets/logos/rollup.svg }
category: Build tools
layout: snippet
parent: /rollup
description: 'Install `@rollup/plugin-typescript` and `tslib`, add the plugin to `plugins`, and enable `declaration` in tsconfig to emit `.d.ts` files.'
last_verified_with: 'Rollup 4.71.0, @rollup/plugin-typescript 12.4.0, TypeScript 6.0.3.'
created_at: 2026-12-01
updated: 2026-12-14
last_verified_at: 2026-12-14
fragments:
  - "rollup -c"
  - "tslib"
  - "typescript"
  - "plugins:"
  - "ts()"
  - "input:"
  - "dir:"
  - "format: 'es'"
  - "ES2022"
  - "declaration"
  - "declarationDir"
  - "--save-dev"
links:
  - title: Rollup cheatsheet
    url: ./rollup
  - title: "@rollup/plugin-typescript"
    url: https://github.com/rollup/plugins/tree/master/packages/typescript
  - title: TypeScript compiler options
    url: https://www.typescriptlang.org/tsconfig/#declaration
---

## Build TypeScript
<!-- {: .-snippets} -->

### Install the plugin
<!-- {: .-snippet} -->

```bash
npm install --save-dev rollup \
  @rollup/plugin-typescript tslib typescript@6
```
<!-- {: data-highlight="@rollup/plugin-typescript"} -->

**Needs peer packages.** `tslib` and `typescript@6` are required alongside the plugin; stay on TypeScript 6 until the plugin supports 7. See [plugin installation](https://github.com/rollup/plugins/tree/master/packages/typescript).

### Add the plugin
<!-- {: .-snippet} -->

#### rollup.config.mjs

```js
import ts from '@rollup/plugin-typescript'

export default {
  input: 'src/main.ts',
  plugins: [ts()],
  output: { dir: 'dist', format: 'es' }
}
```
<!-- {: data-highlight="ts()"} -->

**Compiles `.ts` entries.** The plugin reads your tsconfig and Rollup writes the result to `dist/`. See [plugin options](https://github.com/rollup/plugins/tree/master/packages/typescript#options).

### Set TypeScript options
<!-- {: .-snippet} -->

#### tsconfig.json

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "declaration": true,
    "declarationDir": "dist/types",
    "rootDir": "src",
    "strict": true
  }
}
```
<!-- {: data-highlight="declaration"} -->

**Emits type declarations.** `declarationDir` keeps generated `.d.ts` files separate from the bundle, and `rootDir` stops them nesting under `src/`. See [declaration](https://www.typescriptlang.org/tsconfig/#declaration).

### Build the bundle
<!-- {: .-snippet} -->

#### Terminal

```bash
rollup -c
```
<!-- {: data-highlight="rollup -c"} -->

#### Files

```text
dist/main.js
dist/types/index.d.ts
dist/types/main.d.ts
```

**Produces JS and types.** Both the bundle and the declarations land in `dist/`; each source module gets a declaration. See [output.dir](https://rollupjs.org/configuration-options/#output-dir).

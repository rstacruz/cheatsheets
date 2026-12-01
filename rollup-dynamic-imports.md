---
title: How to code-split with dynamic imports in Rollup
link_title: Rollup code splitting
subtitle: Split bundles at import calls
logo: { src: /assets/logos/rollup.svg }
category: Build tools
layout: snippet
parent: /rollup
description: 'Set `output.dir` and use `import(''./feature.js'')` to emit one chunk per dynamic import; `output.file` fails on multiple chunks.'
last_verified_with: 'Rollup 4.69.1.'
created_at: 2026-12-01
updated: 2026-12-01
last_verified_at: 2026-12-01
fragments:
  - "chunkFileNames"
  - ".then("
  - "output.dir"
  - "output.file"
  - "dist/feature"
  - "feature.js"
  - "chunks/"
  - "[name]-[hash].js"
  - "format: 'es'"
  - "dir:"
  - "file:"
  - "inlineDynamic"
links:
  - title: Rollup cheatsheet
    url: ./rollup
  - title: Code splitting guide
    url: https://rollupjs.org/tutorial/#code-splitting
  - title: output.chunkFileNames
    url: https://rollupjs.org/configuration-options/#output-chunkfilenames
---

## Code splitting
<!-- {: .-snippets} -->

### Split a dynamic import
<!-- {: .-snippet} -->

#### src/main.js

```js
import('./feature.js').then(({ feature }) =>
  console.log(feature()))
```
<!-- {: data-highlight="import("} -->

#### rollup.config.mjs

```js
export default {
  input: 'src/main.js',
  output: { dir: 'dist', format: 'es' }
}
```

#### Files

```text
dist/feature-DkcVyQRZ.js
dist/main.js
```

**Emits a separate chunk.** `output.dir` is required because the build writes more than one file. See [code splitting](https://rollupjs.org/tutorial/#code-splitting).

### Name the chunks
<!-- {: .-snippet} -->

```js
export default {
  input: 'src/main.js',
  output: {
    dir: 'dist',
    format: 'es',
    chunkFileNames: 'chunks/[name]-[hash].js'
  }
}
```
<!-- {: data-highlight="chunkFileNames"} -->

#### Files

```text
dist/chunks/feature-DkcVyQRZ.js
dist/main.js
```

**Groups generated chunks.** The hash changes when the imported module changes. See [output.chunkFileNames](https://rollupjs.org/configuration-options/#output-chunkfilenames).

### Avoid output.file
<!-- {: .-snippet} -->

```js
export default {
  input: 'src/main.js',
  output: {
    file: 'dist/bundle.js',
    format: 'es'
  }
}
```
<!-- {: data-highlight="file"} -->

**`output.file` forbids chunks.** Rollup requires `output.dir` when a build emits multiple chunks. See [output.dir](https://rollupjs.org/configuration-options/#output-dir).

### Force a single file
<!-- {: .-snippet} -->

```js
export default {
  input: 'src/main.js',
  output: {
    file: 'dist/inline.js',
    format: 'es',
    inlineDynamicImports: true
  }
}
```
<!-- {: data-highlight="inlineDynamicImports"} -->

**Inlines dynamic imports.** The imported module is merged into one bundle instead of a chunk. See [inlineDynamicImports](https://rollupjs.org/configuration-options/#output-inlinedynamicimports).

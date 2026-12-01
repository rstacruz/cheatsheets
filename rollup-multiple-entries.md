---
title: How to build multiple entry points with Rollup
link_title: Rollup multiple entries
subtitle: Bundle several entry files
logo: { src: /assets/logos/rollup.svg }
category: Build tools
layout: snippet
parent: /rollup
description: 'Pass an object to `input`, like `{ app: ''src/main.js'' }`, with `output.dir` to emit one named chunk per entry point.'
last_verified_with: 'Rollup 4.69.1.'
created_at: 2026-12-01
updated: 2026-12-01
last_verified_at: 2026-12-01
fragments:
  - "entryFileNames"
  - "app:"
  - "admin:"
  - "src/main.js"
  - "src/admin.js"
  - "dist/app.js"
  - "dist/admin.js"
  - "shared-Cbc2j"
  - "input:"
  - "[name].entry.js"
  - "format: 'es'"
  - "dist/"
links:
  - title: Rollup cheatsheet
    url: ./rollup
  - title: input option
    url: https://rollupjs.org/configuration-options/#input
  - title: output.entryFileNames
    url: https://rollupjs.org/configuration-options/#output-entryfilenames
---

## Multiple entries
<!-- {: .-snippets} -->

### Pass an input array
<!-- {: .-snippet} -->

```js
export default {
  input: ['src/main.js', 'src/admin.js'],
  output: { dir: 'dist', format: 'es' }
}
```
<!-- {: data-highlight="input"} -->

#### Files

```text
dist/admin.js
dist/main.js
dist/shared-Cbc2jDPb.js
```

**Builds every listed file.** Chunk names come from each entry's path; shared imports become their own chunk. See [input](https://rollupjs.org/configuration-options/#input).

### Name the entries
<!-- {: .-snippet} -->

```js
export default {
  input: {
    app: 'src/main.js',
    admin: 'src/admin.js'
  },
  output: { dir: 'dist', format: 'es' }
}
```
<!-- {: data-highlight="app:; admin:"} -->

#### Files

```text
dist/admin.js
dist/app.js
dist/shared-Cbc2jDPb.js
```

**Names chunks by key.** Use the object form when output names should differ from file paths. See [input](https://rollupjs.org/configuration-options/#input).

### Rename the outputs
<!-- {: .-snippet} -->

```js
export default {
  input: {
    app: 'src/main.js',
    admin: 'src/admin.js'
  },
  output: {
    dir: 'dist',
    format: 'es',
    entryFileNames: '[name].entry.js'
  }
}
```
<!-- {: data-highlight="entryFileNames"} -->

#### Files

```text
dist/admin.entry.js
dist/app.entry.js
dist/shared-Cbc2jDPb.js
```

**Customizes entry chunks.** `[name]` is replaced by each `input` key. See [output.entryFileNames](https://rollupjs.org/configuration-options/#output-entryfilenames).

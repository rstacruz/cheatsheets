---
title: How to mark packages as external in Rollup
link_title: Rollup external deps
subtitle: Keep dependencies out of bundles
logo: { src: /assets/logos/rollup.svg }
category: Build tools
layout: snippet
parent: /rollup
description: 'Set `external: [''react'']` in rollup.config.mjs to keep imports out of the bundle, or pass `-e react` on the CLI.'
last_verified_with: 'Rollup 4.69.1.'
created_at: 2026-12-01
updated: 2026-12-01
last_verified_at: 2026-12-01
fragments:
  - "external:"
  - "'react'"
  - "lodash/"
  - "node:path"
  - "isAbsolute("
  - "startsWith("
  - "-e react"
  - "-o dist/cli.js"
  - "-f es"
  - "lodash/isEqual"
  - "missing.js"
  - "not-installed"
links:
  - title: Rollup cheatsheet
    url: ./rollup
  - title: external option
    url: https://rollupjs.org/configuration-options/#external
  - title: Troubleshooting unresolved dependencies
    url: https://rollupjs.org/troubleshooting/#warning-treating-module-as-external-dependency
---

## External packages
<!-- {: .-snippets} -->

### Exclude a package
<!-- {: .-snippet} -->

#### rollup.config.mjs

```js
export default {
  input: 'src/main.js',
  external: ['react', /^lodash\//],
  output: { dir: 'dist', format: 'es' }
}
```
<!-- {: data-highlight="external"} -->

#### dist/main.js

```js
import React from 'react';
import isEqual from 'lodash/isEqual';

console.log(React.version, isEqual(1, 1));
```

**Keeps imports intact.** A string matches one ID; a regex covers `lodash/` subpaths. See [external](https://rollupjs.org/configuration-options/#external).

### Exclude every bare import
<!-- {: .-snippet} -->

#### rollup.config.mjs

```js
import path from 'node:path'

export default {
  input: 'src/main.js',
  external: (id) =>
    !id.startsWith('.') && !path.isAbsolute(id),
  output: { dir: 'dist', format: 'es' }
}
```
<!-- {: data-highlight="startsWith(; isAbsolute("} -->

**Treats node modules as external.** Relative and absolute paths stay in the bundle. See [external as a function](https://rollupjs.org/configuration-options/#external).

### Exclude from the CLI
<!-- {: .-snippet} -->

```bash
rollup src/main.js -o dist/cli.js \
  -f es -e react,lodash/isEqual
```
<!-- {: data-highlight="-e react,lodash/isEqual"} -->

#### Output

```text
src/main.js → dist/cli.js...
```

**Skips the config file.** `-e` takes a comma-separated list of module IDs. See [CLI flags](https://rollupjs.org/command-line-interface/#command-line-flags).

### Spot unresolved imports
<!-- {: .-snippet} -->

#### src/missing.js

```js
import missing from 'not-installed-pkg'
console.log(missing)
```

#### Warning excerpt

```text
not-installed-pkg (imported by "src/missing.js")
```

**Rollup treats them as external.** The warning names each missing import; add it to `external` to silence it. See [troubleshooting](https://rollupjs.org/troubleshooting/#warning-treating-module-as-external-dependency).

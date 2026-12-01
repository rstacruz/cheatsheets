---
title: How to keep the file structure with preserveModules
link_title: Rollup preserveModules
subtitle: Mirror source files in output
logo: { src: /assets/logos/rollup.svg }
category: Build tools
layout: snippet
parent: /rollup
description: 'Set `output.preserveModules: true` with `output.dir` to mirror the source tree; `preserveModulesRoot` strips a leading directory.'
last_verified_with: 'Rollup 4.69.1.'
created_at: 2026-12-01
updated: 2026-12-01
last_verified_at: 2026-12-01
fragments:
  - "preserveModules"
  - "ModulesRoot"
  - "output.dir"
  - "dir: 'dist'"
  - "format: 'es'"
  - "dist/index.js"
  - "dist/utils/"
  - "utils/math.js"
  - "utils/format.js"
  - "src/index.js"
  - "shared/thing.js"
  - "import { add }"
links:
  - title: Rollup cheatsheet
    url: ./rollup
  - title: output.preserveModules
    url: https://rollupjs.org/configuration-options/#output-preservemodules
  - title: output.preserveModulesRoot
    url: https://rollupjs.org/configuration-options/#output-preservemodulesroot
---

## Preserve modules
<!-- {: .-snippets} -->

### Preserve the file tree
<!-- {: .-snippet} -->

```js
export default {
  input: 'src/index.js',
  output: {
    dir: 'dist',
    format: 'es',
    preserveModules: true
  }
}
```
<!-- {: data-highlight="preserveModules"} -->

#### Files

```text
dist/index.js
dist/utils/format.js
dist/utils/math.js
```

**Mirrors the source tree.** Each module becomes its own file under `output.dir`, so `src/utils/` stays as `dist/utils/`. See [output.preserveModules](https://rollupjs.org/configuration-options/#output-preservemodules).

### Strip the source root
<!-- {: .-snippet} -->

#### src/index.js

```js
import { thing } from '../shared/thing.js'

console.log(thing())
```

#### rollup.config.mjs

```js
export default {
  input: 'src/index.js',
  output: {
    dir: 'dist',
    format: 'es',
    preserveModules: true,
    preserveModulesRoot: 'src'
  }
}
```
<!-- {: data-highlight="preserveModulesRoot"} -->

#### Files

```text
dist/index.js
dist/shared/thing.js
```

**Removes the prefix.** Without `preserveModulesRoot`, the entry lands at `dist/src/index.js`. See [output.preserveModulesRoot](https://rollupjs.org/configuration-options/#output-preservemodulesroot).

### Keep imports as paths
<!-- {: .-snippet} -->

#### dist/index.js

```js
import { add } from './utils/math.js';
import { label } from './utils/format.js';
```
<!-- {: data-highlight="./utils/math.js; ./utils/format.js"} -->

**Leaves relative imports.** Consumers keep the original module graph instead of one flat bundle. See [output.preserveModules](https://rollupjs.org/configuration-options/#output-preservemodules).

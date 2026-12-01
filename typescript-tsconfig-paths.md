---
title: How to set path aliases in tsconfig
link_title: TypeScript path aliases
subtitle: Shorter import specifiers
logo: { set: icon-park-outline, name: tree }
category: Build tools
layout: snippet
parent: /typescript
description: 'Set `"paths": { "@/*": ["./src/*"] }` in tsconfig; TypeScript 7 removed `baseUrl`, so targets are relative to the config file.'
last_verified_with: "TypeScript 7.0.2."
created_at: 2026-12-01
updated: 2026-12-01
links:
  - title: tsconfig paths
    url: https://www.typescriptlang.org/tsconfig#paths
  - title: TypeScript cheatsheet
    url: /typescript
---

## Path aliases
<!-- {: .-snippets} -->

### Set the alias
<!-- {: .-snippet} -->

```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```
<!-- {: data-highlight='"@/*": ["./src/*"]'} -->

**Maps the alias.** TypeScript 7 removed `baseUrl`; targets are relative to the config file. See [paths](https://www.typescriptlang.org/tsconfig#paths).

### Import through the alias
<!-- {: .-snippet} -->

```ts
import { db } from '@/db'

console.log(db)
```
<!-- {: data-highlight="@/db"} -->

#### Check resolution

```bash
tsc -p . --noEmit && \
  ls src/db.ts
```

#### Output

```text
src/db.ts
```

**Resolves at type check time.** `paths` changes module lookup but leaves the emitted specifier untouched; a broken alias fails before `ls` runs. See [Modules](https://www.typescriptlang.org/docs/handbook/2/modules.html).

### Use Node subpath imports
<!-- {: .-snippet} -->

#### package.json

```json
{
  "type": "module",
  "imports": {
    "#db": "./src/db.ts"
  }
}
```

#### src/db.ts

```ts
export const db = 'ready'
```

#### main.ts

```ts
import { db } from '#db'

console.log(db)
```
<!-- {: data-highlight="#db"} -->

#### Output

```text
ready
```

**Fixes runtime resolution.** `paths` never rewrites imports; Node uses the `imports` map with a `#` name. See [Node imports](https://nodejs.org/api/packages.html#imports).

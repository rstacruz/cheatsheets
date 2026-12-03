---
title: How to set up Linaria with Next.js
link_title: Linaria with Next.js
subtitle: Next.js adapter for Linaria
logo: { set: icon-park-outline, name: paint }
category: CSS
layout: snippet
parent: /linaria
description: 'Wrap `next.config.mjs` with `withWyw()` from `@wyw-in-js/nextjs` so Next extracts Linaria CSS at build time.'
last_verified_with: "Linaria 8.4.0, WyW-in-JS 2.7.2, Next.js 16.5.0."
created_at: 2026-12-03
updated: 2026-12-03
links:
  - title: Next.js setup
    url: https://wyw-in-js.dev/bundlers/nextjs
  - title: Linaria cheatsheet
    url: /linaria
---

## Next.js setup
<!-- {: .-snippets} -->

### Install the packages
<!-- {: .-snippet} -->

#### Runtime

```bash
pnpm add @linaria/core @linaria/react
```

#### Adapter

```bash
pnpm add -D @wyw-in-js/nextjs
```

**Adds the runtime and adapter.** The adapter registers the WyW loader for webpack and Turbopack builds. See [Next.js setup](https://wyw-in-js.dev/bundlers/nextjs).

### Wrap the config
<!-- {: .-snippet} -->

#### next.config.mjs

```js
import { withWyw } from '@wyw-in-js/nextjs'

export default withWyw({
  reactStrictMode: true,
})
```
<!-- {: data-highlight="withWyw("} -->

**Wraps your Next config.** Keep the app config inside the `withWyw()` call so your Next options still apply. See [Next.js setup](https://wyw-in-js.dev/bundlers/nextjs).

### Style a page
<!-- {: .-snippet} -->

#### app/page.jsx

```jsx
import { styled } from '@linaria/react'

const Box = styled.div`
  padding: ${(p) => p.pad}px;
`

export default function Page() {
  return <Box pad={12}>Hello</Box>
}
```
<!-- {: data-highlight="styled.div"} -->

**Styles server components.** The class is extracted during the build, so the page ships no style runtime. See [Linaria with Next.js](https://github.com/callstack/linaria#setup).

### Ignore generated CSS
<!-- {: .-snippet} -->

#### .gitignore

```text
**/*.wyw-in-js.module.css
```

**Ignores generated CSS.** The adapter writes the extracted CSS next to each source module. See [Next.js setup](https://wyw-in-js.dev/bundlers/nextjs).

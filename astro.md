---
title: Astro
seo_title: Astro cheatsheet — components, islands, content
description: "Astro builds content-first sites with components, content collections and file routes, shipping JavaScript only for interactive islands."
subtitle: Content-first web framework
logo: { src: /assets/logos/astro.svg }
category: JavaScript frameworks
created_at: 2026-12-01
updated: 2026-12-01
last_verified_at: 2026-12-01
last_verified_with: "Astro 7.4.13, Node 26.13.1."
tier: t2
fragments:
  - "astro dev"
  - "astro build"
  - "astro preview"
  - "Astro.props"
  - "interface Props"
  - "<slot />"
  - "client:load"
  - "getStaticPaths"
  - "astro:content"
  - "getCollection"
  - "defineCollection"
  - "glob({ base"
  - "astro add mdx"
  - "astro check"
  - "src/pages/"
  - "output: 'server'"
keywords:
  - Astro 7
  - .astro components
  - Astro props
  - Astro slots
  - Astro content collections
  - Astro CLI
  - Astro islands
intro: |
  [Astro](https://astro.build) is a content-first web framework: file routes, `.astro` components, content collections, islands and a Vite-powered CLI.
links:
  - title: Astro documentation
    url: https://docs.astro.build/en/
  - title: CLI reference
    url: https://docs.astro.build/en/reference/cli-reference/
  - title: Content collections
    url: https://docs.astro.build/en/guides/content-collections/
---

## Quick start
<!-- {: .-three-column} -->

### Create a project

```bash
npm create astro@latest my-site
cd my-site
npm run dev
```
<!-- {: data-highlight="npm create astro"} -->

`--template <name>` skips the prompts; `--add react` installs an integration. The dev server starts on port 4321.

See: [Install and setup](https://docs.astro.build/en/install-and-setup/)

### Project structure

```text
.
├ src/
│ ├ pages/            # file-based routes
│ ├ components/
│ ├ layouts/
│ ├ styles/
│ └ content.config.ts # collection schemas
├ public/             # copied as-is
├ astro.config.mjs
└ tsconfig.json
```
<!-- {: data-highlight="pages/"} -->

Only `src/pages/` is reserved; the other folders are conventions.

See: [Project structure](https://docs.astro.build/en/basics/project-structure/)

### Scripts

```json
{
  "scripts": {
    "dev": "astro dev",
    "build": "astro build",
    "preview": "astro preview"
  }
}
```
<!-- {: data-highlight='"scripts"'} -->

`build` writes `dist/`; `preview` serves that folder locally.

See: [CLI reference](https://docs.astro.build/en/reference/cli-reference/)

## Syntax
<!-- {: .-three-column} -->

### Frontmatter

```html
---
const title = 'Hello, Astro'
const items = ['Dog', 'Cat']
---
<h1>{title}</h1>
<ul>
  {items.map((item) => <li>{item}</li>)}
</ul>
```
<!-- {: data-highlight="---"} -->

TypeScript between the fences runs on the server and never ships. Use `class`, not `className`; attribute values stay strings.

See: [Astro syntax](https://docs.astro.build/en/reference/astro-syntax/)

### Conditionals

```html
---
const show = true
const html = '<b>Hi</b>'
---
{show && <p>Visible</p>}
<Fragment set:html={html} />
```
<!-- {: data-highlight="&&"} -->

`set:html` skips escaping, so pass only trusted content. `<>...</>` is a fragment without a wrapper element.

See: [Template expressions](https://docs.astro.build/en/reference/astro-syntax/#template-expressions)

### Styles and scripts

```html
<h1 class="title">Hi</h1>

<style>
  .title { color: teal; }
</style>

<script>
  document.querySelector('h1')
    ?.addEventListener('click', () => {})
</script>
```
<!-- {: data-highlight="<style>; <script>"} -->

`<style>` is scoped to the component; `is:global` opts out. `<script>` is bundled once per page and cannot be written as an `onclick` attribute.

See: [Client-side scripts](https://docs.astro.build/en/guides/client-side-scripts/)

## Components

### Create a component

#### src/components/Greeting.astro

```html
---
interface Props {
  name: string
  greeting?: string
}
const { name, greeting = 'Hello' } = Astro.props
---
<h2>{greeting}, {name}!</h2>
```
<!-- {: data-highlight="interface Props"} -->

A local `Props` interface is picked up automatically.

See: [Astro components](https://docs.astro.build/en/basics/astro-components/)

### Use a component

```html
---
import Greeting from '../components/Greeting.astro'
const name = 'Ada'
---
<Greeting name={name} greeting="Hi" />
<Greeting {...{ name: 'Grace', greeting: 'Hey' }} />
```
<!-- {: data-highlight="<Greeting"} -->

Props are attributes; use braces for expression values and `{...props}` to spread an object.

See: [Component props](https://docs.astro.build/en/basics/astro-components/#component-props)

### Slots

#### src/components/Card.astro

```html
<div class="card">
  <h2><slot name="title">Untitled</slot></h2>
  <slot />
</div>
```
<!-- {: data-highlight="<slot"} -->

#### src/pages/index.astro

```html
---
import Card from '../components/Card.astro'
---
<Card>
  <h3 slot="title">News</h3>
  <p>Main content</p>
</Card>
```
<!-- {: data-highlight='slot="title"'} -->

Content inside `<slot>` is the fallback; `Astro.slots.has('title')` checks whether it was supplied.

See: [Slots](https://docs.astro.build/en/basics/astro-components/#slots)

### Layouts

#### src/layouts/Base.astro

```html
---
const { title } = Astro.props
---
<html>
  <head><title>{title}</title></head>
  <body><slot /></body>
</html>
```
<!-- {: data-highlight="<slot />"} -->

A layout is a component whose `<slot />` receives the page body.

See: [Layouts](https://docs.astro.build/en/basics/layouts/)

## Markdown and MDX

### Markdown pages

```md
---
layout: ../layouts/Post.astro
title: Hello world
---
# Hello world

Regular **Markdown** content.
```
<!-- {: data-highlight="layout:"} -->

The layout receives `frontmatter`, `headings`, `url` and `compiledContent()` as props.

See: [Markdown pages](https://docs.astro.build/en/guides/markdown-content/#markdown-pages)

### MDX components

#### Install

```sh
npx astro add mdx
```
<!-- {: data-highlight="astro add mdx"} -->

#### src/pages/post.mdx

```md
---
title: Hello
---
import Button from '../components/Button.astro'

# {frontmatter.title}

<Button>Read more</Button>
```
<!-- {: data-highlight="<Button>"} -->

`.md` cannot import components; `.mdx` can. Map HTML tags with `export const components = { h1: Heading }`.

See: [MDX integration](https://docs.astro.build/en/guides/integrations-guide/mdx/)

## Content collections

### Define a collection

#### src/content.config.ts

```ts
import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'

const blog = defineCollection({
  loader: glob({
    base: './src/content/blog',
    pattern: '**/*.{md,mdx}',
  }),
  schema: z.object({
    title: z.string(),
    pubDate: z.coerce.date(),
    draft: z.boolean().default(false),
  }),
})

export const collections = { blog }
```
<!-- {: data-highlight="defineCollection({"} -->

The config lives at `src/content.config.ts`, not inside `src/content/`. `z` is Zod 4 from `astro/zod`.

See: [Define a collection](https://docs.astro.build/en/guides/content-collections/#defining-a-collection)

### Query entries

```html
---
import { getCollection, getEntry } from 'astro:content'

const posts = await getCollection(
  'blog',
  ({ data }) => !data.draft
)
const first = await getEntry('blog', 'post-1')
---
<p>{first?.data.title}</p>
<ul>
  {posts.map((post) => <li>{post.data.title}</li>)}
</ul>
```
<!-- {: data-highlight="getCollection("} -->

Entries use `id`, not `slug`; `getEntry` returns `undefined` when missing. Sort results yourself.

See: [Querying collections](https://docs.astro.build/en/guides/content-collections/#querying-collections)

### Render an entry

```html
---
import { getEntry, render } from 'astro:content'

const post = await getEntry('blog', 'post-1')
if (!post) throw new Error('Post not found')
const { Content } = await render(post)
---
<Content />
```
<!-- {: data-highlight="await render(post)"} -->

`render()` replaces `entry.render()`; MDX entries accept `<Content components={{ h1: Heading }} />`.

See: [render()](https://docs.astro.build/en/reference/modules/astro-content/#render)

## Data and env

### Fetch data

```html
---
const res = await fetch('https://api.example.com/users')
const users = await res.json()
---
<ul>
  {users.map((user) => <li>{user.name}</li>)}
</ul>
```
<!-- {: data-highlight="await fetch("} -->

Frontmatter supports top-level `await`. Fetching runs at build time for static pages and per request with SSR.

See: [Data fetching](https://docs.astro.build/en/guides/data-fetching/)

### Environment variables

```html
---
const api = import.meta.env.PUBLIC_API_URL
const secret = import.meta.env.SECRET_KEY
---
```
<!-- {: data-highlight="PUBLIC_API_URL"} -->

Only `PUBLIC_`-prefixed variables reach the browser; `astro:env` adds typed, validated values.

See: [Environment variables](https://docs.astro.build/en/guides/environment-variables/)

## Routes

### File routes

```text
src/pages/index.astro           → /
src/pages/about.astro           → /about
src/pages/blog/[slug].astro     → /blog/hello
src/pages/docs/[...path].astro  → /docs/a/b
src/pages/api/users.json.ts     → /api/users.json
```

`_`-prefixed files and folders are excluded. Route params are not URL-decoded automatically.

See: [Routing](https://docs.astro.build/en/guides/routing/)

### Static paths

```html
---
import { getCollection } from 'astro:content'

export async function getStaticPaths() {
  const posts = await getCollection('blog')
  return posts.map((post) => ({
    params: { slug: post.id },
    props: { post },
  }))
}
const { post } = Astro.props
---
<h1>{post.data.title}</h1>
```
<!-- {: data-highlight="getStaticPaths"} -->

`getStaticPaths()` returns one page per param set and only runs in static mode.

See: [getStaticPaths()](https://docs.astro.build/en/guides/routing/#getstaticpaths)

### Endpoints

#### src/pages/api/hello.json.ts

```ts
import type { APIRoute } from 'astro'

export const GET: APIRoute = () =>
  new Response(JSON.stringify({ ok: true }), {
    headers: { 'Content-Type': 'application/json' },
  })
```
<!-- {: data-highlight="GET: APIRoute"} -->

Export `GET`, `POST`, `PUT` and others; `HEAD` is derived from `GET`.

See: [Endpoints](https://docs.astro.build/en/guides/endpoints/)

### On-demand rendering

#### src/pages/login.astro

```html
---
export const prerender = false
---
```

#### astro.config.mjs

```js
import { defineConfig } from 'astro/config'

export default defineConfig({
  output: 'server',
  redirects: { '/old': '/new' },
})
```
<!-- {: data-highlight="output: 'server'"} -->

`output: 'server'` needs an adapter; `prerender = true` pins one route back to static.

See: [On-demand rendering](https://docs.astro.build/en/guides/on-demand-rendering/)

## Styling and islands

### Tailwind 4

#### Install

```sh
npx astro add tailwind
```
<!-- {: data-highlight="astro add tailwind"} -->

#### src/styles/global.css

```css
@import "tailwindcss";
```
<!-- {: data-highlight='@import "tailwindcss"'} -->

#### src/layouts/Base.astro

```html
---
import '../styles/global.css'
---
<h1 class="text-3xl font-bold">Hi</h1>
```
<!-- {: data-highlight="global.css"} -->

The Vite plugin replaces `@astrojs/tailwind`; Tailwind 4 configuration lives in CSS.

See: [Tailwind in Astro](https://docs.astro.build/en/guides/styling/#tailwind)

### UI frameworks

#### Install

```sh
npx astro add react
```
<!-- {: data-highlight="astro add react"} -->

#### src/pages/index.astro

```html
---
import Counter from '../components/Counter.jsx'
---
<Counter />
<Counter client:load />
<Counter client:visible />
```

Without `client:*`, a framework component renders to HTML with no JavaScript. Props for hydrated islands must be serializable.

See: [Framework components](https://docs.astro.build/en/guides/framework-components/)

### Islands vs components

![A browser page of static .astro regions with one bounded React island carrying a client:load badge](/assets/illustrations/astro-islands.svg "Only the bordered island ships JavaScript; the rest of the page is static HTML.")
<!-- {: .-figure } -->

| Choice | When to use |
| --- | --- |
| `.astro` | Static markup, layouts, data fetching |
| `client:load` | Interactive UI needed immediately |
| `client:visible` | Widget below the fold |
| `client:only="react"` | Browser-only component |

Prefer `.astro` until you need client state; each island ships its own JavaScript.

See: [Islands](https://docs.astro.build/en/concepts/islands/)

## CLI

### Common commands

| Command | Purpose |
| --- | --- |
| `astro dev` | Dev server on port 4321 |
| `astro build` | Build into `dist/` |
| `astro preview` | Serve the build locally |
| `astro check` | Type-check `.astro` files |
| `astro sync` | Generate Astro module types |
| `astro add react` | Install an integration |
| `astro info` | Show project setup |

`astro check` needs `@astrojs/check` and TypeScript 5 or 6; TS 7 is outside its peer range. `sync` writes `.astro/types.d.ts`.

See: [CLI reference](https://docs.astro.build/en/reference/cli-reference/)

### Dev flags

```bash
astro dev --port 4322 --host --open
```
<!-- {: data-highlight="--port; --host; --open"} -->

#### Flags

| Flag | Purpose |
| --- | --- |
| `--port <n>` | Port, 4321 by default |
| `--host` | Listen on LAN addresses |
| `--open` | Open browser on start |
| `--background` | Run server in background |
| `--force` | Clear the content layer cache |

`astro dev status`, `logs --follow` and `stop` manage a background server.

See: [astro dev](https://docs.astro.build/en/reference/cli-reference/#astro-dev)

### Scaffold and add

```sh
# scaffold a project
npm create astro@latest my-site -- --template blog
```
<!-- {: data-highlight="--template"} -->

```sh
# add an integration
npx astro add mdx
```
<!-- {: data-highlight="astro add"} -->

There is no `astro create` command; `astro add` installs and configures integrations.

See: [Integrations](https://docs.astro.build/en/guides/integrations-guide/)

## Also see

- [Vite cheatsheet](./vite)
- [SvelteKit cheatsheet](./sveltekit)
- [Astro CLI commands](./astro-cli)
- [Create Astro components](./astro-components)
- [Astro component props](./astro-props)
- [Astro slots and children](./astro-slots)
- [Components in Astro Markdown](./astro-mdx)
- [Tailwind in Astro](./astro-tailwind)
- [Astro vs React components](./astro-vs-react)
<!-- {: .-also-see} -->

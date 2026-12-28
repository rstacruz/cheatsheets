---
title: How to use remote functions in SvelteKit
link_title: SvelteKit remote functions
subtitle: Type-safe server calls
logo: { src: /assets/logos/svelte.svg }
category: JavaScript frameworks
layout: snippet
parent: /sveltekit
description: "Set `remoteFunctions: true` under experimental in the SvelteKit config to enable type-safe remote function calls in SvelteKit 3."
last_verified_at: 2026-12-28
last_verified_with: "SvelteKit 3.7.0, Svelte 5.63.0."
created_at: 2026-11-26
updated: 2026-11-28
links:
  - title: Remote functions
    url: https://svelte.dev/docs/kit/remote-functions
---

## Remote functions
<!-- {: .-snippets} -->

### Enable the feature
<!-- {: .-snippet} -->

#### vite.config.ts

```ts
sveltekit({
  experimental: { remoteFunctions: true },
  compilerOptions: {
    experimental: { async: true }
  }
})
```
<!-- {: data-highlight="remoteFunctions: true"} -->

**Opts into the experimental API.** Remote functions are still experimental in SvelteKit 3; see [Remote functions](https://svelte.dev/docs/kit/remote-functions).

### Query the server
<!-- {: .-snippet} -->

#### src/routes/todos/todos.remote.ts

```ts
import { query } from '$app/server'

export const getTodos = query(async () => {
  return await db.todo.findMany()
})
```
<!-- {: data-highlight="query(async"} -->

**Queries the server.** It runs on the server and returns a fetch wrapper; a `query()` in a `.remote.ts` file is safe to import in components. See [query](https://svelte.dev/docs/kit/remote-functions#query).

### Await in markup
<!-- {: .-snippet} -->

```html
<script lang="ts">
  import { getTodos } from './todos.remote'
</script>

{#each await getTodos() as todo (todo.id)}
  <li>{todo.title}</li>
{/each}
```
<!-- {: data-highlight="await getTodos()"} -->

**Renders when the query resolves.** The nearest `<svelte:boundary>` handles loading and errors; see [query](https://svelte.dev/docs/kit/remote-functions#query).

### Validate arguments
<!-- {: .-snippet} -->

```ts
import * as v from 'valibot'
import { query } from '$app/server'

export const getTodo = query(
  v.string(),
  async (id) => {
    return await db.todo.findFirstOrThrow({
      where: { id }
    })
  }
)
```
<!-- {: data-highlight="v.string()"} -->

**Checks the payload.** Validation runs before the handler; the first argument is a Standard Schema, so the HTTP endpoint cannot pass junk. See [Query arguments](https://svelte.dev/docs/kit/remote-functions#query-Query-arguments).

### Submit with a form
<!-- {: .-snippet} -->

#### todos.remote.ts

```ts
import * as v from 'valibot'
import { form } from '$app/server'

export const addTodo = form(
  v.object({
    title: v.pipe(v.string(), v.nonEmpty())
  }),
  async ({ title }) => {
    await db.todo.create({ data: { title } })
  }
)
```
<!-- {: data-highlight="form("} -->

#### +page.svelte

```html
<form {...addTodo}>
  <input {...addTodo.fields.title.as('text')} />
  <button>Add</button>
</form>
```

**Carries form attributes.** The spread supplies method, action, and field attributes; it works without JavaScript and enhances itself. See [form](https://svelte.dev/docs/kit/remote-functions#form).

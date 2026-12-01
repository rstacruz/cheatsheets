---
title: How to read path parameters in Hono
link_title: Hono path params
subtitle: URL segments in handlers
logo: { set: icon-park-outline, name: tree }
category: JavaScript frameworks
layout: snippet
parent: /hono
description: 'Use `c.req.param("id")` inside a Hono route to read the `:id` URL segment as a string.'
created_at: 2026-12-01
updated: 2026-12-01
last_verified_with: "Hono 4.13.23."
links:
  - title: Routing
    url: https://hono.dev/docs/api/routing
  - title: Hono cheatsheet
    url: /hono
---

## Path parameters
<!-- {: .-snippets} -->

### Read one segment
<!-- {: .-snippet} -->

```ts
app.get('/users/:id', (c) => {
  const id = c.req.param('id')
  return c.text(`User ${id}`)
})
```
<!-- {: data-highlight="c.req.param("} -->

**Reads one segment.** `GET /users/42` returns `User 42`. See [Path parameter](https://hono.dev/docs/api/routing#path-parameter).

### Read all segments
<!-- {: .-snippet} -->

```ts
app.get('/posts/:id/comment/:comment_id',
  (c) => {
    const { id, comment_id } = c.req.param()
    return c.json({ id, comment_id })
  })
```
<!-- {: data-highlight="c.req.param()"} -->

**Returns every value.** Calling `param()` with no name returns an object keyed by parameter name. See [Path parameter](https://hono.dev/docs/api/routing#path-parameter).

### Constrain a segment
<!-- {: .-snippet} -->

```ts
app.get('/post/:date{[0-9]+}', (c) => {
  const date = c.req.param('date')
  return c.json({ date })
})
```
<!-- {: data-highlight=":date{[0-9]+}"} -->

**Matches a pattern.** `GET /post/2026` returns `{"date":"2026"}`. See [Regexp](https://hono.dev/docs/api/routing#regexp).

### Make a segment optional
<!-- {: .-snippet} -->

```ts
app.get('/api/animal/:type?', (c) =>
  c.text('Animal!')
)
```
<!-- {: data-highlight=":type?"} -->

**Matches both forms.** This route handles `/api/animal` and `/api/animal/cat`. See [Optional parameter](https://hono.dev/docs/api/routing#optional-parameter).

---
title: How to control loader revalidation in React Router
link_title: React Router revalidation
subtitle: Refresh loader data
logo: { set: icon-park-outline, name: router }
category: JavaScript frameworks
layout: snippet
parent: /react-router
description: 'Call `useRevalidator().revalidate()` manually, or export `shouldRevalidate()` to skip a route loader after an action.'
created_at: 2026-12-03
updated: 2026-12-03
links:
  - title: Optimize revalidation
    url: https://reactrouter.com/how-to/optimize-revalidation
  - title: React Router cheatsheet
    url: /react-router
---

## Revalidate data
<!-- {: .-snippets} -->

### Revalidate manually
<!-- {: .-snippet} -->

```tsx
const revalidator = useRevalidator()

revalidator.revalidate()
```
<!-- {: data-highlight="useRevalidator("} -->

**Refetches active loaders.** After an action, React Router revalidates automatically. See [useRevalidator](https://reactrouter.com/api/hooks/useRevalidator).

### Skip for one form
<!-- {: .-snippet} -->

```tsx
<Form
  action='/analytics'
  method='post'
  defaultShouldRevalidate={false}
/>
```
<!-- {: data-highlight="defaultShouldRevalidate"} -->

**Opts out per form.** Routes without `shouldRevalidate` use this value at the call site. See [Route object](https://reactrouter.com/start/data/route-object).

### Skip for one route
<!-- {: .-snippet} -->

```tsx
export function shouldRevalidate({
  formMethod,
  formAction,
  defaultShouldRevalidate
}) {
  if (formMethod === 'POST' &&
      formAction?.endsWith('/analytics')) {
    return false
  }

  return defaultShouldRevalidate
}
```
<!-- {: data-highlight="shouldRevalidate"} -->

**Overrides the defaults.** This controls only this route's loader, not its parents. See [Optimize revalidation](https://reactrouter.com/how-to/optimize-revalidation).

### Fetch fresh data
<!-- {: .-snippet} -->

```tsx
fetcher.load('/tasks/1/stats')
```
<!-- {: data-highlight="fetcher.load("} -->

**Loads without revalidation.** A fetcher gets extra data without refetching the page. See [Fetchers](https://reactrouter.com/how-to/fetchers).

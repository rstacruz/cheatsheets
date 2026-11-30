---
title: How to show TanStack Query devtools
link_title: TanStack Query devtools
subtitle: Inspect queries and mutations
logo: { set: icon-park-outline, name: database-code }
category: JavaScript frameworks
layout: snippet
description: 'Install `@tanstack/react-query-devtools` and render `<ReactQueryDevtools initialIsOpen={false} />` inside the provider.'
last_verified_with: "TanStack Query 5.108.4."
tier: t3
created_at: 2026-12-01
updated: 2026-12-01
links:
  - title: Devtools
    url: https://tanstack.com/query/latest/docs/framework/react/devtools
---

## Devtools
<!-- {: .-snippets} -->

### Install
<!-- {: .-snippet} -->

```sh
pnpm add -D @tanstack/react-query-devtools
```
<!-- {: data-highlight="@tanstack/react-query-devtools"} -->

**Adds the package.** Devtools are excluded from production bundles by default. See [devtools](https://tanstack.com/query/latest/docs/framework/react/devtools).

### Floating panel
<!-- {: .-snippet} -->

```tsx
<QueryClientProvider client={queryClient}>
  <App />
  <ReactQueryDevtools initialIsOpen={false} />
</QueryClientProvider>
```
<!-- {: data-highlight="initialIsOpen"} -->

**Shows a floating panel.** Its toggle sits in a corner of the app. See [devtools](https://tanstack.com/query/latest/docs/framework/react/devtools).

### Embedded panel
<!-- {: .-snippet} -->

```tsx
{isOpen && (
  <ReactQueryDevtoolsPanel
    onClose={() => setIsOpen(false)}
  />
)}
```
<!-- {: data-highlight="ReactQueryDevtoolsPanel"} -->

**Embeds the panel.** Useful inside your own debug UI. See [devtools](https://tanstack.com/query/latest/docs/framework/react/devtools).

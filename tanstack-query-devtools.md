---
title: How to show TanStack Query devtools
link_title: TanStack Query devtools
subtitle: Inspect queries and mutations
logo: { set: icon-park-outline, name: database-code }
category: JavaScript frameworks
layout: snippet
parent: /tanstack-query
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

### Show the panel
<!-- {: .-snippet} -->

#### Render

```tsx
<QueryClientProvider client={queryClient}>
  <App />
  <ReactQueryDevtools initialIsOpen={false} />
</QueryClientProvider>
```
<!-- {: data-highlight="<ReactQueryDevtools"} -->

#### Install

```sh
pnpm add -D @tanstack/react-query-devtools
```
<!-- {: data-highlight="pnpm add -D @tanstack/react-query-devtools"} -->

**Shows a floating panel.** Mount near the app root; devtools are excluded from production. See [devtools](https://tanstack.com/query/latest/docs/framework/react/devtools).

### Position and theme
<!-- {: .-snippet} -->

```tsx
<ReactQueryDevtools
  buttonPosition="top-right"
  theme="dark"
/>
```
<!-- {: data-highlight="buttonPosition; theme"} -->

**Moves the toggle.** `buttonPosition` places the toggle; `theme` overrides the saved theme. See [devtools](https://tanstack.com/query/latest/docs/framework/react/devtools).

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

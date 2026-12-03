---
title: How to use keyframes in Linaria
link_title: Linaria keyframes
subtitle: Scoped CSS animations
logo: { set: icon-park-outline, name: paint }
category: CSS
layout: snippet
parent: /linaria
description: 'Declare `@keyframes spin` inside the styled tag; Linaria renames the animation per class so it cannot clash.'
last_verified_with: "Linaria 8.4.0, WyW-in-JS 2.7.2."
created_at: 2026-12-03
updated: 2026-12-04
links:
  - title: Keyframes
    url: https://github.com/callstack/linaria/blob/master/docs/BASICS.md
  - title: Linaria cheatsheet
    url: /linaria
---

## Keyframes
<!-- {: .-snippets} -->

### Declare keyframes in the tag
<!-- {: .-snippet} -->

```js
const Spinner = styled.div`
  animation: spin 1s linear infinite;

  @keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
`
```
<!-- {: data-highlight="@keyframes"} -->

**Scopes the animation name.** The built CSS renames it to something like `spin-s596u7t`, so the name cannot collide. See [Keyframes](https://github.com/callstack/linaria/blob/master/docs/BASICS.md).

### Reuse a keyframe name safely
<!-- {: .-snippet} -->

```js
const A = styled.div`
  animation: spin 1s linear infinite;
  @keyframes spin {
    from { opacity: 0; }
    to { opacity: 1; }
  }
`

const B = styled.div`
  animation: spin 2s linear infinite;
  @keyframes spin {
    from { opacity: 0.5; }
    to { opacity: 1; }
  }
`
```
<!-- {: data-highlight="@keyframes spin"} -->

**Allows the same name twice.** Each component gets its own renamed copy, so both `spin` declarations stay independent. See [Keyframes](https://github.com/callstack/linaria/blob/master/docs/BASICS.md).

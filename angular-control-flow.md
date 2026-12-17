---
title: How to use Angular template control flow
link_title: Angular control flow
subtitle: if, for, and switch blocks
logo: { src: /assets/logos/angular.svg }
category: JavaScript frameworks
layout: snippet
parent: /angular
description: 'Wrap markup in `@if`, repeat items with `@for (...; track item.id)`, and branch with `@switch` instead of structural directives.'
last_verified_with: "Angular 22.3."
created_at: 2026-12-18
updated: 2026-12-18
last_verified_at: 2026-12-18
links:
  - title: Control flow
    url: https://angular.dev/guide/templates/control-flow
  - title: Angular cheatsheet
    url: ./angular
---

## Control flow
<!-- {: .-snippets} -->

### Conditionally render
<!-- {: .-snippet} -->

```html
@if (user(); as user) {
  <p>Hello {{ user.name }}</p>
} @else {
  <a routerLink="/login">Sign in</a>
}
```
<!-- {: data-highlight="@if"} -->

**Renders when truthy.** `as user` aliases the truthy value; `@else if` and `@else` handle other branches. See [Control flow](https://angular.dev/guide/templates/control-flow).

### Repeat with @for
<!-- {: .-snippet} -->

```html
<ul>
  @for (item of items(); track item.id) {
    <li>{{ $index }}: {{ item.name }}</li>
  } @empty {
    <li>No items.</li>
  }
</ul>
```
<!-- {: data-highlight="track item.id; @empty"} -->

**Loops with identity.** `track` preserves DOM nodes; `$index`, `$first`, `$last`, and `$count` are available. See [Control flow](https://angular.dev/guide/templates/control-flow).

### Switch on a value
<!-- {: .-snippet} -->

```html
@switch (role()) {
  @case ('admin') { <app-admin /> }
  @case ('editor') { <app-editor /> }
  @default { <app-member /> }
}
```
<!-- {: data-highlight="@switch"} -->

**Matches with strict equality.** There is no fallthrough, and `@default` handles unmatched values. See [Control flow](https://angular.dev/guide/templates/control-flow).

### Cache a template value
<!-- {: .-snippet} -->

```html
@let total = subtotal() + tax();
<p>Total: {{ total }}</p>
```
<!-- {: data-highlight="@let"} -->

**Declares a local value.** `@let` recomputes with its dependencies and cannot be reassigned. See [Variables](https://angular.dev/guide/templates/variables).

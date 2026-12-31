---
title: How to read Angular route params
link_title: Read Angular route params
subtitle: Params as inputs or snapshots
logo: { src: /assets/logos/angular.svg }
category: JavaScript frameworks
layout: snippet
parent: /angular
description: "Enable `withComponentInputBinding()` to bind `:id` to an `input()` signal, or read `route.snapshot.paramMap.get('id')`."
last_verified_with: "Angular 22.3."
created_at: 2026-12-18
updated: 2026-12-18
last_verified_at: 2026-12-18
links:
  - title: Read route state
    url: https://angular.dev/guide/routing/read-route-state
  - title: Angular cheatsheet
    url: ./angular
---

## Reading route params
<!-- {: .-snippets} -->

### Bind params as inputs
<!-- {: .-snippet} -->

#### app.config.ts

```ts
providers: [
  provideRouter(
    routes,
    withComponentInputBinding(),
  ),
],
```
<!-- {: data-highlight="withComponentInputBinding()"} -->

#### user.ts

```ts
import { Component, input } from '@angular/core'

@Component({
  selector: 'app-user',
  template: '',
})
export class User {
  id = input.required<string>()
}
```
<!-- {: data-highlight="id = input.required<string>()"} -->

**Maps route params to inputs.** With `withComponentInputBinding()`, `/users/42` sets `id` to `'42'` and updates on navigation. See [Read route state](https://angular.dev/guide/routing/read-route-state).

### Read a snapshot
<!-- {: .-snippet} -->

```ts
import { Component, inject } from '@angular/core'
import { ActivatedRoute } from '@angular/router'

@Component({
  selector: 'app-user',
  template: '',
})
export class User {
  private route = inject(ActivatedRoute)
  id = this.route.snapshot
    .paramMap.get('id')
}
```
<!-- {: data-highlight=".paramMap.get('id')"} -->

**Reads the current value.** The snapshot is static; subscribe to `route.params` or use an input signal to react to later navigations. See [Read route state](https://angular.dev/guide/routing/read-route-state).

### Read query params
<!-- {: .-snippet} -->

```ts
import { Component, inject } from '@angular/core'
import { ActivatedRoute } from '@angular/router'

@Component({
  selector: 'app-list',
  template: '',
})
export class List {
  private route = inject(ActivatedRoute)
  sort = this.route.snapshot
    .queryParamMap.get('sort')
}
```
<!-- {: data-highlight=".queryParamMap.get('sort')"} -->

**Reads query strings.** `queryParamMap` is keyed by parameter names such as `sort` in `?sort=price`. See [Read route state](https://angular.dev/guide/routing/read-route-state).

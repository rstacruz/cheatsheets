---
title: How to fetch data with Angular httpResource
link_title: Angular httpResource
subtitle: Reactive GET requests
logo: { src: /assets/logos/angular.svg }
category: JavaScript frameworks
layout: snippet
parent: /angular
description: "Call `httpResource<User>(() => '/api/users/' + this.id())` to fetch JSON as signals and read `isLoading()`, `error()`, and `reload()`."
last_verified_with: "Angular 22.3."
created_at: 2026-12-18
updated: 2026-12-18
last_verified_at: 2026-12-18
links:
  - title: httpResource
    url: https://angular.dev/guide/http/http-resource
  - title: Angular cheatsheet
    url: ./angular
---

## Reactive HTTP
<!-- {: .-snippets} -->

### Fetch a user
<!-- {: .-snippet} -->

```ts
import { Component, input } from '@angular/core'
import {
  httpResource,
} from '@angular/common/http'

@Component({
  selector: 'app-user',
  template: '',
})
export class UserView {
  id = input.required<string>()
  user = httpResource<User>(() =>
    '/api/users/' + this.id())
}
```
<!-- {: data-highlight="httpResource<User>("} -->

**Fetches into signals.** Both the URL and response are reactive; read `user.value()` only after `hasValue()` passes. See [httpResource](https://angular.dev/guide/http/http-resource).

### React to params
<!-- {: .-snippet} -->

```ts
import { Component, signal } from '@angular/core'
import {
  httpResource,
} from '@angular/common/http'

@Component({
  selector: 'app-search',
  template: `
    @if (user.hasValue()) {
      <p>{{ user.value().name }}</p>
    } @else if (user.isLoading()) {
      <p>Loading...</p>
    } @else if (user.error()) {
      <p>Failed to load.</p>
    }
  `,
})
export class Search {
  query = signal('Ada')
  user = httpResource<User>(() => ({
    url: '/api/users',
    params: { q: this.query() },
  }))
}
```
<!-- {: data-highlight="params: { q: this.query() }"} -->

**Refetches on changes.** Signal reads inside the request function trigger a new request when they change. See [httpResource](https://angular.dev/guide/http/http-resource).

### Reload and parse
<!-- {: .-snippet} -->

```ts
import { Component, signal } from '@angular/core'
import {
  httpResource,
} from '@angular/common/http'

@Component({
  selector: 'app-user',
  template: '',
})
export class UserView {
  id = signal(1)
  user = httpResource<User>(
    () => '/api/users/' + this.id(),
    { parse: parseUser },
  )

  reload() {
    this.user.reload()
  }
}
```
<!-- {: data-highlight="user.reload(); parse: parseUser"} -->

**Reloads or validates.** `reload()` refetches the current URL; `parse` transforms raw JSON before it reaches `value()`. See [httpResource](https://angular.dev/guide/http/http-resource).

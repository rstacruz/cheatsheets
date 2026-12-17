---
title: How to inject a service in Angular
link_title: Inject an Angular service
subtitle: Services and inject()
logo: { src: /assets/logos/angular.svg }
category: JavaScript frameworks
layout: snippet
parent: /angular
description: 'Decorate a class with `@Service()` and call `inject(MyService)` in a field initializer, constructor, or factory.'
last_verified_with: "Angular 22.3."
created_at: 2026-12-18
updated: 2026-12-18
last_verified_at: 2026-12-18
links:
  - title: Dependency injection
    url: https://angular.dev/guide/di
  - title: Angular cheatsheet
    url: ./angular
---

## Injecting services
<!-- {: .-snippets} -->

### Define a service
<!-- {: .-snippet} -->

```ts
import { Service, signal } from '@angular/core'

@Service()
export class Cart {
  items = signal<string[]>([])

  add(item: string) {
    this.items.update((all) => [...all, item])
  }
}
```
<!-- {: data-highlight="@Service()"} -->

**Creates a root singleton.** `@Service()` is shorthand for `@Injectable({ providedIn: 'root' })` in Angular 22. See [Creating services](https://angular.dev/guide/di/creating-and-using-services).

### Inject into a component
<!-- {: .-snippet} -->

```ts
import { Component, inject } from '@angular/core'
import { Cart } from './cart'

@Component({
  selector: 'app-cart',
  template: '',
})
export class CartView {
  private cart = inject(Cart)

  add() {
    this.cart.add('Book')
  }
}
```
<!-- {: data-highlight="inject(Cart)"} -->

**Injects with inject().** Call it in a field initializer or constructor; outside an injection context it throws NG0203. See [Dependency injection](https://angular.dev/guide/di).

### Scope to a component
<!-- {: .-snippet} -->

```ts
import { Component, inject } from '@angular/core'
import { PanelState } from './panel-state'

@Component({
  selector: 'app-panel',
  providers: [PanelState],
  template: '',
})
export class Panel {
  private state = inject(PanelState)
}
```
<!-- {: data-highlight="providers: [PanelState]"} -->

**Creates a local instance.** Providers on a component or route create a child injector that descendants can read. See [Hierarchical injectors](https://angular.dev/guide/di/hierarchical-dependency-injection).

### Provide a token
<!-- {: .-snippet} -->

```ts
import { InjectionToken } from '@angular/core'

export const API_URL =
  new InjectionToken<string>(
    'api.url',
    {
      providedIn: 'root',
      factory: () => 'https://api.example.com',
    },
  )
```
<!-- {: data-highlight="new InjectionToken<string>("} -->

**Provides a non-class value.** Import the token and call `inject(API_URL)` wherever it is needed. See [Defining providers](https://angular.dev/guide/di/defining-dependency-providers).

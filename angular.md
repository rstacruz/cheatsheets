---
title: Angular
subtitle: Type-safe web app framework
logo: { src: /assets/logos/angular.svg }
category: JavaScript frameworks
tier: t2
fragments:
  - "ng serve"
  - "ng generate"
  - "@Component"
  - "signal(0)"
  - "computed(() =>"
  - "inject("
  - "@if ("
  - "@for (item of"
  - "track item.id"
  - "provideRouter"
  - "routerLink"
  - "FormField"
  - "form("
  - "httpResource"
  - "input.required"
  - "bootstrapApp"
keywords:
  - Angular 22
  - standalone components
  - signals
  - template control flow
  - dependency injection
  - routing
  - signal forms
  - reactive forms
  - httpResource
created_at: 2026-12-18
updated: 2026-12-18
last_verified_at: 2026-12-18
last_verified_with: "Angular 22.3, Angular CLI 22.3, TypeScript 6.0."
intro: |
  [Angular](https://angular.dev) is a TypeScript framework with standalone components, signals, routing, and forms. This guide targets Angular 22.
links:
  - title: Angular documentation
    url: https://angular.dev/guide
  - title: Installation
    url: https://angular.dev/installation
  - title: CLI reference
    url: https://angular.dev/tools/cli
  - title: GitHub repository
    url: https://github.com/angular/angular
---

## Quick start

### Create a project

```bash
npm create @angular@latest my-app
cd my-app
npm start
```
<!-- {: data-highlight="npm create @angular"} -->

`ng new` scaffolds a standalone app with routing and Vitest; `npm start` runs `ng serve` on port 4200.

See: [Installation](https://angular.dev/installation)

### CLI commands

| Command | Description |
| --- | --- |
| `npm start` | Dev server on port 4200 |
| `ng generate component user` | Scaffold a component |
| `ng build` | Production bundle in `dist/` |
| `ng test` | Run Vitest tests |
| `ng serve --port 3000` | Run dev server on another port |
| `ng update` | Upgrade packages and migrations |
| `ng add @angular/material` | Add a library schematic |

Add `--dry-run` to generators to preview the files they create.

See: [CLI reference](https://angular.dev/tools/cli)

### Bootstrap

```ts
import { bootstrapApplication } from '@angular/platform-browser'
import { App } from './app/app'
import { appConfig } from './app/app.config'

bootstrapApplication(App, appConfig)
```
<!-- {: data-highlight="bootstrapApplication(App, appConfig)"} -->

`app.config.ts` supplies the root providers passed to `bootstrapApplication`.

See: [bootstrapApplication](https://angular.dev/api/platform-browser/bootstrapApplication)

### App config

```ts
import { ApplicationConfig } from '@angular/core'
import { provideRouter } from '@angular/router'
import { routes } from './app.routes'

export const appConfig: ApplicationConfig = {
  providers: [provideRouter(routes)],
}
```
<!-- {: data-highlight="provideRouter(routes)"} -->

Register app-wide providers in `providers`; pass feature functions such as `withComponentInputBinding()` to `provideRouter()`.

See: [ApplicationConfig](https://angular.dev/api/core/ApplicationConfig)

## Components

### Standalone component

```ts
import { Component, input } from '@angular/core'

@Component({
  selector: 'app-user',
  template: `<h2>{{ name() }}</h2>`,
})
export class User {
  name = input('Ada')
}
```
<!-- {: data-highlight="@Component"} -->

Components are standalone by default; list other components, directives, and pipes in `imports`.

See: [Components](https://angular.dev/guide/components)

### Inputs and outputs

```ts
import {
  Component, input, output,
} from '@angular/core'

@Component({
  selector: 'app-card',
  template: '',
})
export class Card {
  title = input.required<string>()
  closed = output<void>()
}
```
<!-- {: data-highlight="title = input.required<string>(); closed = output<void>()"} -->

`input()` returns a read-only signal; `output()` emits with `.emit(value)`, received in the parent through `$event`.

See: [Inputs](https://angular.dev/guide/components/inputs), [Outputs](https://angular.dev/guide/components/outputs)

### Two-way model inputs

```ts
import { Component, model } from '@angular/core'

@Component({
  selector: 'app-counter',
  template: `
    <button (click)="count.update(n => n + 1)">
      {{ count() }}
    </button>
  `,
})
export class Counter {
  count = model(0)
}
```
<!-- {: data-highlight="model(0)"} -->

`model()` combines an input and output; parents bind it with `[(count)]="total"`.

See: [Model inputs](https://angular.dev/guide/components/inputs#model-inputs)

### Content projection

```ts
@Component({
  selector: 'app-card',
  template: `
    <ng-content select="app-title" />
    <hr />
    <ng-content />
  `,
})
export class Card {}
```
<!-- {: data-highlight='<ng-content select="app-title" />; <ng-content />'} -->

Projected children fill matching slots; the bare `<ng-content />` receives everything left over.

See: [Content projection](https://angular.dev/guide/components/content-projection)

### Lifecycle hooks

| Hook | Runs |
| --- | --- |
| `ngOnInit()` | Once after initial inputs |
| `ngOnChanges()` | After inputs change |
| `ngAfterViewInit()` | Once after view children init |
| `ngAfterContentInit()` | Once after content init |
| `ngOnDestroy()` | Once before destruction |
| `afterNextRender()` | Function; after next render |
| `afterEveryRender()` | Function; after each render |

Use `DestroyRef.onDestroy()` for cleanup; read initial inputs in `ngOnInit()`.

See: [Component lifecycle](https://angular.dev/guide/components/lifecycle)

### Queries

```ts
import {
  Component, ElementRef, viewChild,
} from '@angular/core'

@Component({
  selector: 'app-form',
  template: `<input #email>`,
})
export class Form {
  email = viewChild<ElementRef<HTMLInputElement>>('email')
}
```
<!-- {: data-highlight="viewChild<ElementRef<HTMLInputElement>>('email')"} -->

Queries are signals; use `viewChild`, `viewChildren`, `contentChild`, or `contentChildren`, and `.required` for guaranteed matches.

See: [Queries](https://angular.dev/guide/components/queries)

### Component styles

```ts
@Component({
  selector: 'app-badge',
  template: `<span>New</span>`,
  styles: `
    :host { display: inline-block; }
    span { color: teal; }
  `,
})
export class Badge {}
```
<!-- {: data-highlight=":host"} -->

Styles are scoped to the component; `:host` targets its host element, and `styles` may use any CSS selector.

See: [Styling](https://angular.dev/guide/components/styling)

## Templates
<!-- {: .-three-column} -->

### Text and property binding

```html
<h1>{{ title() }}</h1>
<img [src]="avatar()" [alt]="name()">
<button [disabled]="busy()">Save</button>
<p [attr.role]="role()">{{ text() }}</p>
```
<!-- {: data-highlight="{{ title() }}; [src]; [disabled]; [attr.role]"} -->

`{{ }}` renders text; `[]` binds DOM properties, and `[attr.*]` sets attributes such as `aria-*`.

See: [Binding](https://angular.dev/guide/templates/binding)

### Class and style binding

```html
<div [class.active]="isActive()"></div>
<div [class]="classes()"></div>
<div [style.width.px]="width()"></div>
```
<!-- {: data-highlight="[class.active]; [class]; [style.width.px]"} -->

`[class]` accepts a string, array, or object; `[style]` accepts a string or object, and `[style.width.px]` adds a unit to a number.

See: [Binding](https://angular.dev/guide/templates/binding)

### Events

```html
<button (click)="save()">Save</button>
<input (keyup.enter)="search($event)">
<form (submit)="onSubmit($event)">
  ...
</form>
```
<!-- {: data-highlight="(click); (keyup.enter); (submit)"} -->

`$event` holds the DOM event; key modifiers include `.enter`, `.escape`, `.shift`, and `.code.*`.

See: [Event listeners](https://angular.dev/guide/templates/event-listeners)

### Conditionals and switch

```html
@if (user(); as user) {
  <p>Hello {{ user.name }}</p>
} @else {
  <a routerLink="/login">Sign in</a>
}

@switch (role()) {
  @case ('admin') { <app-admin /> }
  @default { <app-member /> }
}
```
<!-- {: data-highlight="@if; @switch"} -->

`@if` aliases truthy values with `as`; `@switch` compares with `===` and needs no `break`.

See: [Control flow](https://angular.dev/guide/templates/control-flow)

### Loops with @for

```html
<ul>
  @for (item of items(); track item.id) {
    <li>{{ $index }}: {{ item.name }}</li>
  } @empty {
    <li>No items.</li>
  }
</ul>
```
<!-- {: data-highlight="@for; track item.id"} -->

`track` preserves row identity; `$index`, `$first`, `$last`, `$even`, `$odd`, and `$count` are in scope.

See: [Control flow](https://angular.dev/guide/templates/control-flow)

### Template variables

#### @let

```html
@let total = subtotal() + tax();
<p>Total: {{ total }}</p>
```
<!-- {: data-highlight="@let"} -->

#### Reference variable

```html
<input #email>
<button (click)="send(email.value)">
  Send
</button>
```
<!-- {: data-highlight="#email"} -->

`@let` declares a local value that recomputes with its dependencies and cannot be reassigned; `#email` references the input element.

See: [Variables](https://angular.dev/guide/templates/variables)

### Pipes

```html
<p>{{ price() | currency }}</p>
<p>{{ date() | date: 'mediumDate' }}</p>
<p>{{ name() | uppercase }}</p>
```
<!-- {: data-highlight="| currency; | date: 'mediumDate'; | uppercase"} -->

Pipes are pure by default; import standalone pipes such as `CurrencyPipe` and `DatePipe` from `@angular/common`.

See: [Pipes](https://angular.dev/guide/templates/pipes)

## Deferred and errors

### Deferred views

```html
@defer (on viewport) {
  <heavy-chart />
} @placeholder {
  <p>Scroll to load</p>
} @loading (minimum 200ms) {
  <p>Loading...</p>
}
```
<!-- {: data-highlight="@defer (on viewport); @placeholder; @loading (minimum 200ms)"} -->

Defers standalone dependencies into a lazy chunk; triggers include `idle`, `viewport`, `interaction`, `hover`, `timer`, and `when`.

See: [Deferred loading](https://angular.dev/guide/templates/defer)

### Error boundaries

```html
@boundary {
  <app-risky-chart />
} @error {
  <p>Something went wrong.</p>
  <button (click)="$reset()">Retry</button>
}
```
<!-- {: data-highlight="@boundary; @error; $reset()"} -->

`@boundary` catches render and change-detection errors (developer preview); `$error` holds the error and `$reset()` retries.

See: [Error boundaries](https://angular.dev/guide/templates/error-boundaries)

## Signals
<!-- {: .-three-column} -->

### Writable signals

```ts
import { signal } from '@angular/core'

const count = signal(0)

count.set(3)
count.update((n) => n + 1)
console.log(count()) // 4
```
<!-- {: data-highlight="signal(0); count.set(3); count.update((n) => n + 1)"} -->

`signal()` returns a getter function; `.set()` replaces the value and `.update()` derives from the previous one.

See: [Signals](https://angular.dev/guide/signals)

### Computed signals

```ts
import {
  computed, signal,
} from '@angular/core'

const first = signal('Ada')
const last = signal('Lovelace')
const full = computed(
  () => `${first()} ${last()}`,
)
```
<!-- {: data-highlight="computed("} -->

Computed values are lazy and memoized; dependencies are tracked dynamically when the derivation runs.

See: [Computed](https://angular.dev/api/core/computed)

### Effects

```ts
import {
  Component, effect, signal,
} from '@angular/core'

@Component({
  selector: 'app-counter',
  template: `{{ count() }}`,
})
export class Counter {
  count = signal(0)

  constructor() {
    effect((onCleanup) => {
      const value = this.count()
      const timer = setTimeout(
        () => console.log(value), 500,
      )
      onCleanup(() => clearTimeout(timer))
    })
  }
}
```
<!-- {: data-highlight="effect((onCleanup)"} -->

Effects sync signals to imperative APIs from a constructor; `onCleanup` runs before reruns and on destroy. Prefer `computed()` for derived state.

See: [Effects](https://angular.dev/guide/signals/effect)

### Writable linked state

```ts
import {
  linkedSignal, signal,
} from '@angular/core'

const options = signal(['Ground', 'Air'])
const selected = linkedSignal(() =>
  options()[0])

selected.set('Air')
options.set(['Sea'])
console.log(selected()) // 'Sea'
```
<!-- {: data-highlight="linkedSignal("} -->

`linkedSignal()` resets when its source changes, but stays writable for local selections.

See: [linkedSignal](https://angular.dev/guide/signals/linked-signal)

### Async resources

```ts
import {
  Component, resource, signal,
} from '@angular/core'

@Component({
  selector: 'app-user',
  template: '',
})
export class User {
  id = signal(1)
  user = resource({
    params: () => this.id(),
    loader: ({ params }) =>
      fetch(`/api/${params}`),
  })
}
```
<!-- {: data-highlight="resource("} -->

Status signals are `value()`, `hasValue()`, `isLoading()`, and `error()`; call `reload()` to rerun the loader.

See: [Resources](https://angular.dev/guide/signals/resource)

### RxJS interop

```ts
import { Component } from '@angular/core'
import {
  toSignal, toObservable,
} from '@angular/core/rxjs-interop'
import { interval } from 'rxjs'

@Component({
  selector: 'app-clock',
  template: `{{ ticks() }}`,
})
export class Clock {
  ticks = toSignal(interval(1000), {
    initialValue: 0,
  })
  tickStream = toObservable(this.ticks)
}
```
<!-- {: data-highlight="toSignal(interval(1000); toObservable(this.ticks)"} -->

Call `toSignal()` in an injection context; it unsubscribes on destroy, while `toObservable()` turns a signal into an observable.

See: [RxJS interop](https://angular.dev/ecosystem/rxjs-interop)

## Dependency injection
<!-- {: .-three-column} -->

### Create a service

```ts
import {
  Service, signal,
} from '@angular/core'

@Service()
export class Cart {
  items = signal<string[]>([])

  add(item: string) {
    this.items.update((all) => [
      ...all, item,
    ])
  }
}
```
<!-- {: data-highlight="@Service()"} -->

`@Service()` is the Angular 22 shorthand for a root singleton; use `@Injectable()` for constructor DI or custom providers.

See: [Creating services](https://angular.dev/guide/di/creating-and-using-services)

### Inject dependencies

```ts
import {
  Component, inject,
} from '@angular/core'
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

Call `inject()` in field initializers, constructors, or factories; using it outside an injection context throws NG0203.

See: [Dependency injection](https://angular.dev/guide/di)

### Provide tokens

```ts
import {
  InjectionToken,
} from '@angular/core'

export const API_URL =
  new InjectionToken<string>(
    'api.url',
    {
      providedIn: 'root',
      factory: () =>
        'https://api.example.com',
    },
  )
```
<!-- {: data-highlight="new InjectionToken<string>("} -->

Use tokens for config, functions, and primitives; a token factory runs in an injection context and can call `inject()`.

See: [Defining providers](https://angular.dev/guide/di/defining-dependency-providers)

### Scoped providers

```ts
import { Component } from '@angular/core'
import {
  PanelState,
} from './panel-state'

@Component({
  selector: 'app-panel',
  providers: [PanelState],
  template: '',
})
export class Panel {}
```
<!-- {: data-highlight="providers: [PanelState]"} -->

Component and route providers create local instances; child injectors see parent providers, never the reverse.

See: [Hierarchical injectors](https://angular.dev/guide/di/hierarchical-dependency-injection)

## Routing
<!-- {: .-three-column} -->

### Define routes

```ts
import { Routes } from '@angular/router'
import { Home } from './home'

export const routes: Routes = [
  { path: '', component: Home },
  {
    path: 'users/:id',
    loadComponent: () =>
      import('./user')
        .then((m) => m.User),
  },
  { path: '**', redirectTo: '' },
]
```
<!-- {: data-highlight="loadComponent: () =>"} -->

The first matching route wins; `loadComponent` and `loadChildren` lazy-load chunks, and `**` catches unknown paths. Export the route component as default to load it with `import('./user')` directly.

See: [Define routes](https://angular.dev/guide/routing/define-routes)

### Outlets and links

```html
<nav>
  <a
    routerLink="/users"
    routerLinkActive="active"
  >
    Users
  </a>
  <a [routerLink]="['/users', id()]">
    Me
  </a>
</nav>
<router-outlet />
```
<!-- {: data-highlight='routerLink="/users"; [routerLink]; routerLinkActive="active"; <router-outlet />'} -->

`RouterLink`, `RouterLinkActive`, and `RouterOutlet` are standalone directives; import them in the component that uses them.

See: [Outlets](https://angular.dev/guide/routing/show-routes-with-outlets), [Navigate](https://angular.dev/guide/routing/navigate-to-routes)

### Read route params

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
import {
  Component, input,
} from '@angular/core'

@Component({
  selector: 'app-user',
  template: '',
})
export class User {
  id = input.required<string>()
}
```
<!-- {: data-highlight="id = input.required<string>()"} -->

Binding maps `:id` to matching inputs; for snapshots inject `ActivatedRoute` and read `route.snapshot.paramMap.get('id')`.

See: [Read route state](https://angular.dev/guide/routing/read-route-state)

### Navigate in code

```ts
import {
  Component, inject,
} from '@angular/core'
import { Router } from '@angular/router'

@Component({
  selector: 'app-search',
  template: '',
})
export class Search {
  private router = inject(Router)

  open(id: string) {
    this.router.navigate(['/users', id])
  }
}
```
<!-- {: data-highlight="this.router.navigate(['/users', id])"} -->

`navigate()` takes a commands array; pass `queryParams` or `relativeTo` in the options argument.

See: [Navigate to routes](https://angular.dev/guide/routing/navigate-to-routes)

### Guard a route

```ts
import { inject } from '@angular/core'
import {
  CanActivateFn, Router,
} from '@angular/router'
import { Auth } from './auth'

export const authGuard:
  CanActivateFn = () => {
    const router = inject(Router)
    return inject(Auth).ok() ||
      router.createUrlTree(['/login'])
  }
```
<!-- {: data-highlight="createUrlTree(['/login'])"} -->

Attach as `canActivate: [authGuard]`; return a `UrlTree` to redirect instead of returning `false` and calling `navigate()`.

See: [Route guards](https://angular.dev/guide/routing/route-guards)

## Forms
<!-- {: .-three-column} -->

### Signal forms

```ts
import {
  Component, signal,
} from '@angular/core'
import {
  form, FormField,
} from '@angular/forms/signals'

@Component({
  selector: 'app-login',
  imports: [FormField],
  template: `
    <input
      [formField]="loginForm.email"
    />
    <p>{{ loginForm.email().value() }}</p>
  `,
})
export class Login {
  model = signal({ email: '' })
  loginForm = form(this.model)
}
```
<!-- {: data-highlight="form(this.model); [formField]"} -->

The model signal is the source of truth; field nodes expose state signals like `value()`, `invalid()`, and `touched()`.

See: [Signal forms](https://angular.dev/essentials/signal-forms)

### Validate signal forms

```ts
import {
  email, form, required,
} from '@angular/forms/signals'

loginForm = form(this.model, (path) => {
  required(path.email, {
    message: 'Email is required',
  })
  email(path.email)
})
```
<!-- {: data-highlight="required(; email(path.email)"} -->

Schemas run reactively; show errors when `field().touched() && field().invalid()`, list `field().errors()`, and disable submit on `loginForm().invalid()`.

See: [Validation](https://angular.dev/guide/forms/signals/validation)

### Submit a signal form

```ts
import {
  Component, signal,
} from '@angular/core'
import {
  form, FormField, FormRoot, required,
} from '@angular/forms/signals'

@Component({
  selector: 'app-contact',
  imports: [FormField, FormRoot],
  template: `
    <form [formRoot]="contactForm">
      <input
        [formField]="contactForm.name"
      />
      <button type="submit">Send</button>
    </form>
  `,
})
export class Contact {
  model = signal({ name: '' })
  contactForm = form(
    this.model,
    (path) => required(path.name),
    {
      submission: {
        action: async (field) => {
          await save(field().value())
        },
      },
    },
  )
}
```
<!-- {: data-highlight="[formRoot]; action: async"} -->

`FormRoot` handles submit and `novalidate`; `submitting()` prevents double sends, and `action` runs only after validation passes.

See: [Form submission](https://angular.dev/guide/forms/signals/form-submission)

### Reactive forms

```ts
import { Component } from '@angular/core'
import {
  FormControl, FormGroup,
  ReactiveFormsModule, Validators,
} from '@angular/forms'

@Component({
  selector: 'app-profile',
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <input formControlName="email" />
    </form>
  `,
})
export class Profile {
  form = new FormGroup({
    email: new FormControl('', [
      Validators.required,
      Validators.email,
    ]),
  })
}
```
<!-- {: data-highlight="[formGroup]; formControlName"} -->

Reactive forms keep the model in the class; read `form.value`, `form.valid`, and `control.errors`.

See: [Reactive forms](https://angular.dev/guide/forms/reactive-forms)

### Template-driven forms

```ts
import { Component } from '@angular/core'
import {
  FormsModule,
} from '@angular/forms'

@Component({
  selector: 'app-signup',
  imports: [FormsModule],
  template: `
    <form>
      <input name="email"
        [(ngModel)]="email" required>
    </form>
  `,
})
export class Signup {
  email = ''
}
```
<!-- {: data-highlight='[(ngModel)]="email"'} -->

`FormsModule` enables `ngModel` for simple forms; export `#email="ngModel"` to inspect errors in the template.

See: [Template-driven forms](https://angular.dev/guide/forms/template-driven-forms)

## HTTP
<!-- {: .-three-column} -->

### HttpClient

```ts
import {
  Service, inject,
} from '@angular/core'
import {
  HttpClient,
} from '@angular/common/http'

@Service()
export class Users {
  private http = inject(HttpClient)

  list() {
    return this.http.get<User[]>(
      '/api/users',
    )
  }

  create(user: NewUser) {
    return this.http.post<User>(
      '/api/users', user,
    )
  }
}
```
<!-- {: data-highlight="this.http.get<User[]>; this.http.post<User>"} -->

`HttpClient` is injectable by default in Angular 21+; requests are cold observables, so subscribe or call `firstValueFrom()`.

See: [HTTP setup](https://angular.dev/guide/http/setup)

### Reactive GETs

```ts
import {
  Component, input,
} from '@angular/core'
import {
  httpResource,
} from '@angular/common/http'

@Component({
  selector: 'app-user',
  template: `
    @if (user.hasValue()) {
      <p>{{ user.value().name }}</p>
    }
  `,
})
export class UserView {
  id = input.required<string>()
  user = httpResource<User>(() =>
    '/api/users/' + this.id())
}
```
<!-- {: data-highlight="httpResource<User>("} -->

`httpResource` re-fetches when `id()` changes, cancels the old request, and exposes `isLoading()`, `hasValue()`, `error()`, and `reload()`.

See: [httpResource](https://angular.dev/guide/http/http-resource)

### HTTP providers

```ts
providers: [
  provideHttpClient(
    withInterceptors([authInterceptor]),
  ),
],
```
<!-- {: data-highlight="withInterceptors([authInterceptor])"} -->

`HttpClient` works without setup; call `provideHttpClient()` to register functional interceptors or XSRF options.

See: [HTTP setup](https://angular.dev/guide/http/setup)

## Also see

- [TypeScript cheatsheet](typescript) — types, generics, and strict mode
- [AngularJS cheatsheet](angularjs) — archived AngularJS 1.x guide
- [RxJS documentation](https://rxjs.dev/guide/overview) — observables used by HTTP and Router
- [Angular documentation](https://angular.dev/guide) — official guides and API reference
- [Angular CLI reference](https://angular.dev/tools/cli) — all `ng` commands
- [Angular style guide](https://angular.dev/style-guide) — naming and project conventions

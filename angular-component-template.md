---
title: How to create an Angular component template
link_title: Angular component template
subtitle: Template, styles, and usage
logo: { src: /assets/logos/angular.svg }
category: JavaScript frameworks
layout: snippet
parent: /angular
description: 'Decorate a class with `@Component` and point `templateUrl` or `template` at its HTML; add the component to `imports` to use it.'
last_verified_with: "Angular 22.3."
created_at: 2026-12-18
updated: 2026-12-18
last_verified_at: 2026-12-18
links:
  - title: Components
    url: https://angular.dev/guide/components
  - title: Angular cheatsheet
    url: ./angular
---

## Component template
<!-- {: .-snippets} -->

### Generate the files
<!-- {: .-snippet} -->

```bash
ng generate component user-card
```
<!-- {: data-highlight="ng generate component"} -->

**Scaffolds the component files.** `ng g c user-card` creates the TypeScript, HTML, CSS, and spec files; add `--skip-tests` to omit the spec. See [Angular CLI](https://angular.dev/cli/generate/component).

### Define the template
<!-- {: .-snippet} -->

#### user-card.ts

```ts
import { Component, input } from '@angular/core'

@Component({
  selector: 'app-user-card',
  styleUrl: './user-card.css',
  templateUrl: './user-card.html',
})
export class UserCard {
  name = input.required<string>()
}
```
<!-- {: data-highlight="templateUrl: './user-card.html'"} -->

#### user-card.html

```html
<article>
  <h3>{{ name() }}</h3>
</article>
```

**Links an external template.** `templateUrl` and `styleUrl` resolve relative to the component file, while `template` inlines the HTML. See [Components](https://angular.dev/guide/components).

### Use the component
<!-- {: .-snippet} -->

```ts
import { Component } from '@angular/core'
import { UserCard } from './user-card/user-card'

@Component({
  selector: 'app-root',
  imports: [UserCard],
  template: `<app-user-card name="Ada" />`,
})
export class App {}
```
<!-- {: data-highlight="imports: [UserCard]"} -->

**Registers it for the template.** Add the component to `imports`, then render its selector and bind inputs. See [Components](https://angular.dev/guide/components).

---
title: How to build a form with Angular Signal Forms
link_title: Angular Signal Forms
subtitle: Signal-based form state
logo: { src: /assets/logos/angular.svg }
category: JavaScript frameworks
layout: snippet
parent: /angular
description: 'Create a model with `signal()`, wrap it in `form()`, and bind inputs with `[formField]` to sync values and validation.'
last_verified_with: "Angular 22.3."
created_at: 2026-12-18
updated: 2026-12-18
last_verified_at: 2026-12-18
links:
  - title: Signal forms
    url: https://angular.dev/essentials/signal-forms
  - title: Angular cheatsheet
    url: ./angular
---

## Signal forms
<!-- {: .-snippets} -->

### Create the model
<!-- {: .-snippet} -->

```ts
import { Component, signal } from '@angular/core'
import {
  form, FormField,
} from '@angular/forms/signals'

@Component({
  selector: 'app-login',
  imports: [FormField],
  template: `
    <input [formField]="loginForm.email" />
  `,
})
export class Login {
  model = signal({ email: '' })
  loginForm = form(this.model)
}
```
<!-- {: data-highlight="form(this.model); [formField]"} -->

**Wraps the model signal.** Field nodes expose `value()`, `invalid()`, `touched()`, and `errors()` signals. See [Signal forms](https://angular.dev/essentials/signal-forms).

### Add validation
<!-- {: .-snippet} -->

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

**Runs schema checks.** Show errors when `field().touched() && field().invalid()`, and list `field().errors()`. See [Validation](https://angular.dev/guide/forms/signals/validation).

### Submit the form
<!-- {: .-snippet} -->

```ts
import { Component, signal } from '@angular/core'
import {
  FormField, FormRoot, form, required,
} from '@angular/forms/signals'

@Component({
  selector: 'app-contact',
  imports: [FormField, FormRoot],
  template: `
    <form [formRoot]="contactForm">
      <input [formField]="contactForm.email" />
      <button type="submit">Send</button>
    </form>
  `,
})
export class Contact {
  model = signal({ email: '' })
  contactForm = form(
    this.model,
    (path) => required(path.email),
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

**Submits only when valid.** `FormRoot` marks fields touched and runs `action` only after validation passes; `submitting()` stays true while the action runs. See [Form submission](https://angular.dev/guide/forms/signals/form-submission).

### Update values in code
<!-- {: .-snippet} -->

```ts
loginForm.email().value.set('ada@example.com')
console.log(loginForm.email().value())
```
<!-- {: data-highlight="loginForm.email().value.set('ada@example.com')"} -->

**Writes through the field.** Setting the field updates both the field tree and the underlying model signal. See [Form models](https://angular.dev/guide/forms/signals/models).

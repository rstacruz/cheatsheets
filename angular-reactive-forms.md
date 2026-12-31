---
title: How to build a reactive form in Angular
link_title: Angular reactive forms
subtitle: FormGroup and FormControl
logo: { src: /assets/logos/angular.svg }
category: JavaScript frameworks
layout: snippet
parent: /angular
description: "Create a typed `FormGroup` with `new FormControl('', Validators.required)` and bind it with `[formGroup]` and `formControlName`."
last_verified_with: "Angular 22.3."
created_at: 2026-12-18
updated: 2026-12-18
last_verified_at: 2026-12-18
links:
  - title: Reactive forms
    url: https://angular.dev/guide/forms/reactive-forms
  - title: Angular cheatsheet
    url: ./angular
---

## Reactive forms
<!-- {: .-snippets} -->

### Create the form model
<!-- {: .-snippet} -->

#### profile-form.ts

```ts
import {
  FormControl, FormGroup, Validators,
} from '@angular/forms'

export function createProfileForm() {
  return new FormGroup({
    email: new FormControl('', [
      Validators.required,
      Validators.email,
    ]),
  })
}
```
<!-- {: data-highlight="new FormGroup({"} -->

**Builds a typed model.** Each `FormControl` has a value and optional validators; `FormGroup` tracks them together. See [Reactive forms](https://angular.dev/guide/forms/reactive-forms).

### Bind the template
<!-- {: .-snippet} -->

```ts
import { Component } from '@angular/core'
import {
  ReactiveFormsModule,
} from '@angular/forms'
import {
  createProfileForm,
} from './profile-form'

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
  form = createProfileForm()
}
```
<!-- {: data-highlight="[formGroup]; formControlName"} -->

**Connects model to inputs.** `ReactiveFormsModule` is an `NgModule`; add it to the component `imports` and bind inputs by name. See [Reactive forms](https://angular.dev/guide/forms/reactive-forms).

### Show validation errors
<!-- {: .-snippet} -->

```html
@if (form.controls.email.touched &&
  form.controls.email.invalid) {
  <p>Enter a valid email.</p>
}
```
<!-- {: data-highlight="form.controls.email.invalid"} -->

**Reads control state.** Check `invalid`, `touched`, `dirty`, and `errors` before showing a message. See [Validation](https://angular.dev/guide/forms/form-validation).

### Update and reset values
<!-- {: .-snippet} -->

#### Update

```ts
form.patchValue({ email: 'ada@example.com' })
```
<!-- {: data-highlight="form.patchValue({ email: 'ada@example.com' })"} -->

#### Reset

```ts
form.reset()
```
<!-- {: data-highlight="form.reset()"} -->

**Updates or resets the model.** `patchValue()` merges fields; `reset()` clears values and validation state. See [Reactive forms](https://angular.dev/guide/forms/reactive-forms).

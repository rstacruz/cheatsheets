---
title: How to use web components in Solid
link_title: Solid web components
subtitle: Custom elements in JSX
logo: { src: /assets/logos/solid.svg }
category: JavaScript frameworks
layout: snippet
parent: /solid
description: "Write `<x-foo attr={value()} prop:obj={obj()}>` in Solid: plain attributes are strings and `prop:` assigns a property."
last_verified_with: "Solid 2.0.4, @solidjs/web 2.0.1."
created_at: 2026-12-01
updated: 2026-12-01
links:
  - title: Integrate non-Solid code
    url: https://docs.solidjs.com/guides/integrate-non-solid-code
  - title: TypeScript
    url: https://docs.solidjs.com/guides/typescript#custom-elements
---

## Web components
<!-- {: .-snippets} -->

### Set attributes and properties
<!-- {: .-snippet} -->

```jsx
<date-picker
  value={date()}
  prop:disabledDates={holidays()}
/>
```
<!-- {: data-highlight="value={date()}; prop:disabledDates"} -->

**Uses the right binding form.** Attributes are strings; `prop:` assigns arrays, objects, and other property values. See [Web components](https://docs.solidjs.com/guides/integrate-non-solid-code/#web-components).

### Listen for custom events
<!-- {: .-snippet} -->

```jsx
<date-picker
  onDatechange={e => setDate(e.detail.value)}
/>
```
<!-- {: data-highlight="onDatechange"} -->

**Lowercases the event name.** `onDatechange` listens for `datechange`; for an event dispatched as `dateChange` or with a hyphen, use the ref form below. See [Web components](https://docs.solidjs.com/guides/integrate-non-solid-code/#web-components).

### Declare the element
<!-- {: .-snippet} -->

```ts
export {}

declare module '@solidjs/web' {
  namespace JSX {
    interface IntrinsicElements {
      'date-picker':
        HTMLAttributes<HTMLElement> & {
          value?: string
          "prop:disabledDates"?: string[]
          onDatechange?: (
            e: CustomEvent<{ value: string }>
          ) => void
        }
    }
  }
}
```
<!-- {: data-highlight="declare module"} -->

**Teaches TypeScript the tag.** Augment `@solidjs/web`, and keep `export {}` so the block extends its types. See [Custom elements](https://docs.solidjs.com/guides/typescript#custom-elements).

### Attach a native listener
<!-- {: .-snippet} -->

```jsx
<my-el
  ref={el =>
    el.addEventListener('dateChange', handler)
  }
/>
```
<!-- {: data-highlight="addEventListener("} -->

**Uses the exact event name.** A `ref` callback runs once when the element is created; put cleanup in an owned primitive. See [Refs and directives](https://docs.solidjs.com/concepts/components-and-jsx#refs-and-directives).

---
title: Gremlins.js
seo_title: Gremlins.js cheatsheet — monkey testing, hooks
description: "Gremlins.js monkey-tests web apps with random clicks and scrolls, custom gremlins, hooks, and asynchronous test flows."
subtitle: JavaScript monkey-testing library
logo: { set: icon-park-outline, name: monkey }
category: JavaScript testing
created_at: 2014-03-22
updated: 2026-11-25
tier: t3
last_verified_with: "Gremlins.js 2.2.0."
weight: -1
intro: |
  [Gremlins](https://github.com/marmelab/gremlins.js) is a JavaScript library to do "monkey-testing" by providing random user input (clicks, scrolls, and so on).
links:
  - title: Specifying gremlins
    url: https://github.com/marmelab/gremlins.js#setting-gremlins-and-mogwais-to-use-in-a-test
---

## Example

### Simple example

```html
<script
  src='https://cdn.jsdelivr.net/npm/gremlins/dist/gremlins.js'>
</script>
<script>
gremlins.createHorde().unleash()
</script>
```
<!-- {: data-highlight="gremlins.createHorde().unleash()"} -->

![](https://camo.githubusercontent.com/130e101ee69d4d9b6f065df0a0404c861eb5ce18/687474703a2f2f7374617469632e6d61726d656c61622e636f6d2f746f646f2e676966?q=99)

See: [Basic usage](https://github.com/marmelab/gremlins.js#basic-usage)

### Custom gremlins

```js
gremlins.createHorde()
  .allGremlins()
  .gremlin(function () {
    document.activeElement.blur()
  })
```
<!-- {: data-highlight="gremlin"} -->

Runs the given function at regular intervals.

See: [Configuring gremlins](https://github.com/marmelab/gremlins.js#configuring-gremlins)

### Full example

```js
gremlins.createHorde()
  .gremlin(gremlins.species.formFiller())
  .gremlin(gremlins.species.clicker()
    .clickTypes(['click'])
    .canClick(element => { ··· })
    .showAction((x, y) => { ··· }))
  .gremlin(gremlins.species.scroller())
  .mogwai(gremlins.mogwais.alert())
  .mogwai(gremlins.mogwais.fps())
  .mogwai(gremlins.mogwais.gizmo().maxErrors(2))
  .unleash()
```

By default, all gremlins and mogwais species are added to the horde. Do it this way to customize gremlins.

See: [Specifying gremlins](https://github.com/marmelab/gremlins.js#setting-gremlins-and-mogwais-to-use-in-a-test)

## Hooks

### Before and after

```js
gremlins.createHorde()
  .before(function () {
    this.log('sync')
    console.profile('gremlins')
  })
  .after(function () {
    this.log('done')
    console.profileEnd()
  })
```
<!-- {: data-highlight="before; after"} -->

See: [Hooks](https://github.com/marmelab/gremlins.js#executing-code-before-or-after-the-attack)

### Asynchronous

```js
gremlins.createHorde()
  .before(function (done) {
    setTimeout(() => {
      this.log('async')
      done()
    }, 500)
  })
```
<!-- {: data-highlight="done"} -->

See: [Asynchronous hooks](https://github.com/marmelab/gremlins.js#executing-code-before-or-after-the-attack)

## References

- [marmelab/gremlins.js](https://github.com/marmelab/gremlins.js)

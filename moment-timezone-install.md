---
title: How to install Moment Timezone
link_title: Install Moment Timezone
subtitle: npm install and ESM import
logo: { set: icon-park-outline, name: time }
category: Date libraries
layout: snippet
parent: /moment-timezone
description: "Run `npm install moment-timezone` to add the library and zone data, then import `moment-timezone` directly."
created_at: 2026-11-29
updated: 2026-11-29
last_verified_with: "Moment Timezone 0.6.6, Node 26.13.1."
links:
  - title: Use Moment Timezone
    url: https://momentjs.com/timezone/docs/#/use-it/
---

## Installing
<!-- {: .-snippets} -->

### Install the package
<!-- {: .-snippet} -->

```sh
npm install moment-timezone
```
<!-- {: data-highlight="npm install"} -->

**Adds the library and zones.** Node preloads all available zones; see [Node.js](https://momentjs.com/timezone/docs/#/use-it/node-js/).

### Import from moment-timezone
<!-- {: .-snippet} -->

```js
import moment from 'moment-timezone'

moment().tz('America/Los_Angeles').format()
```
<!-- {: data-highlight="from 'moment-timezone'"} -->

**Extends Moment in one import.** Do not import base `moment` separately, since mixed versions can break zone methods; see [Node.js](https://momentjs.com/timezone/docs/#/use-it/node-js/).

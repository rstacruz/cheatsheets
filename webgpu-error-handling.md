---
title: How to handle WebGPU errors
link_title: WebGPU error handling
subtitle: Handle GPU errors
category: Browser APIs
layout: snippet
parent: /webgpu
description: 'Wrap commands in `device.pushErrorScope("validation")` and await `popErrorScope()`; unscoped errors arrive as `uncapturederror` events.'
created_at: 2026-12-06
updated: 2026-12-06
last_verified_with: "WebGPU Candidate Recommendation Draft, Chromium 158."
last_verified_at: 2026-12-06
keywords: [WebGPU errors, pushErrorScope, uncapturederror, device.lost]
links:
  - title: GPUDevice.popErrorScope()
    url: https://developer.mozilla.org/en-US/docs/Web/API/GPUDevice/popErrorScope
  - title: WebGPU cheatsheet
    url: /webgpu
---

## Catch errors
<!-- {: .-snippets} -->

### Scope validation
<!-- {: .-snippet} -->

```js
device.pushErrorScope('validation')

device.createBuffer({ size: 16, usage: 0 })

const error = await device.popErrorScope()
console.log(error?.message)
// Buffer usages must not be 0.
```
<!-- {: data-highlight="pushErrorScope("} -->

**Captures later commands.** `popErrorScope()` resolves to `null` when nothing in the scope failed. See [popErrorScope()](https://developer.mozilla.org/en-US/docs/Web/API/GPUDevice/popErrorScope).

### Catch the rest
<!-- {: .-snippet} -->

```js
device.addEventListener(
  'uncapturederror',
  (event) => {
    console.error(event.error.message)
  }
)
```
<!-- {: data-highlight="uncapturederror"} -->

**Logs unscoped errors.** Use the event for telemetry, not control flow. See [WebGPU error handling](https://developer.mozilla.org/en-US/docs/Web/API/WebGPU_API#gpu_error_handling).

### Watch for loss
<!-- {: .-snippet} -->

```js
device.lost.then((info) => {
  if (info.reason !== 'destroyed') {
    recreateDeviceAndResources()
  }
})
```
<!-- {: data-highlight="device.lost"} -->

**Rebuilds on device loss.** Only a `'destroyed'` reason follows `device.destroy()`. See [GPUDevice.lost](https://developer.mozilla.org/en-US/docs/Web/API/GPUDevice/lost).

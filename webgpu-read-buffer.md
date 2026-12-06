---
title: How to read a WebGPU buffer back to the CPU
link_title: WebGPU read buffer
subtitle: Copy, map, and read buffers
category: Browser APIs
layout: snippet
parent: /webgpu
description: 'Copy a GPU buffer to a `MAP_READ | COPY_DST` staging buffer, then call `mapAsync(GPUMapMode.READ)` and read its mapped range.'
created_at: 2026-12-06
updated: 2026-12-06
last_verified_with: "WebGPU Candidate Recommendation Draft, Chromium 158."
last_verified_at: 2026-12-06
keywords: [WebGPU mapAsync, staging buffer, GPUBuffer]
links:
  - title: GPUBuffer.mapAsync()
    url: https://developer.mozilla.org/en-US/docs/Web/API/GPUBuffer/mapAsync
  - title: WebGPU cheatsheet
    url: /webgpu
---

## Read back
<!-- {: .-snippets} -->

### Copy to staging
<!-- {: .-snippet} -->

```js
const staging = device.createBuffer({
  size: bytes,
  usage: GPUBufferUsage.MAP_READ |
    GPUBufferUsage.COPY_DST
})

encoder.copyBufferToBuffer(
  src, 0, staging, 0, bytes
)
device.queue.submit([encoder.finish()])
```
<!-- {: data-highlight="copyBufferToBuffer("} -->

**Needs a staging buffer.** The source needs `COPY_SRC`; `MAP_READ` combines only with `COPY_DST`, so copy the results before mapping. See [copyBufferToBuffer()](https://developer.mozilla.org/en-US/docs/Web/API/GPUCommandEncoder/copyBufferToBuffer).

### Map and read
<!-- {: .-snippet} -->

```js
await staging.mapAsync(GPUMapMode.READ)
const values = new Float32Array(
  staging.getMappedRange().slice(0)
)
staging.unmap()
```
<!-- {: data-highlight="mapAsync("} -->

**Copies before unmapping.** `unmap()` detaches every mapped range, so slice the bytes while it is still mapped. See [getMappedRange()](https://developer.mozilla.org/en-US/docs/Web/API/GPUBuffer/getMappedRange).

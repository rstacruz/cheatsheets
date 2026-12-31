---
title: How to copy a WebGPU texture to a buffer
link_title: WebGPU copy texture
subtitle: Read pixels from a texture
category: Browser APIs
layout: snippet
parent: /webgpu
description: 'Use `encoder.copyTextureToBuffer()` with a computed, 256-aligned `bytesPerRow` and a destination buffer sized `bytesPerRow * height`.'
created_at: 2026-12-06
updated: 2026-12-06
last_verified_with: "WebGPU Candidate Recommendation Draft, Chromium 158."
last_verified_at: 2026-12-06
keywords: [WebGPU copyTextureToBuffer, bytesPerRow, texture pixels]
links:
  - title: GPUCommandEncoder.copyTextureToBuffer()
    url: https://developer.mozilla.org/en-US/docs/Web/API/GPUCommandEncoder/copyTextureToBuffer
  - title: WebGPU cheatsheet
    url: /webgpu
---

## Copy pixels
<!-- {: .-snippets} -->

### Copy rows
<!-- {: .-snippet} -->

```js
const bytesPerRow =
  Math.ceil(width * 4 / 256) * 256

encoder.copyTextureToBuffer(
  { texture },
  { buffer, bytesPerRow },
  [width, height]
)
device.queue.submit([encoder.finish()])
```
<!-- {: data-highlight="copyTextureToBuffer("} -->

**Aligns rows to 256 bytes.** Use the smallest multiple of 256 that fits one row; allocate `bytesPerRow * height`. Source needs `COPY_SRC`, buffer `COPY_DST | MAP_READ`. See [copyTextureToBuffer()](https://developer.mozilla.org/en-US/docs/Web/API/GPUCommandEncoder/copyTextureToBuffer).

### Read the pixels
<!-- {: .-snippet} -->

```js
await buffer.mapAsync(GPUMapMode.READ)
const data = new Uint8Array(
  buffer.getMappedRange()
)
const pixel = Array.from(data.slice(0, 4))
buffer.unmap()
```
<!-- {: data-highlight="getMappedRange("} -->

**Maps the copied bytes.** Each row starts at `bytesPerRow`; the first four bytes are the top-left pixel. See [getMappedRange()](https://developer.mozilla.org/en-US/docs/Web/API/GPUBuffer/getMappedRange).

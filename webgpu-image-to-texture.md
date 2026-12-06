---
title: How to upload an image to a WebGPU texture
link_title: WebGPU image to texture
subtitle: Canvas and video upload
category: Browser APIs
layout: snippet
parent: /webgpu
description: 'Call `device.queue.copyExternalImageToTexture()` with a canvas, ImageBitmap, or video and a texture with COPY_DST and RENDER_ATTACHMENT usage.'
created_at: 2026-12-06
updated: 2026-12-06
last_verified_with: "WebGPU Candidate Recommendation Draft, Chromium 158."
last_verified_at: 2026-12-06
keywords: [WebGPU texture upload, copyExternalImageToTexture, ImageBitmap]
links:
  - title: GPUQueue.copyExternalImageToTexture()
    url: https://developer.mozilla.org/en-US/docs/Web/API/GPUQueue/copyExternalImageToTexture
  - title: WebGPU cheatsheet
    url: /webgpu
---

## Upload an image
<!-- {: .-snippets} -->

### Create the texture
<!-- {: .-snippet} -->

```js
const texture = device.createTexture({
  size: [image.width, image.height],
  format: 'rgba8unorm',
  usage: GPUTextureUsage.TEXTURE_BINDING |
    GPUTextureUsage.COPY_DST |
    GPUTextureUsage.RENDER_ATTACHMENT
})
```
<!-- {: data-highlight="createTexture("} -->

**Needs copy and render usage.** The upload requires `COPY_DST` and `RENDER_ATTACHMENT`; sampling needs `TEXTURE_BINDING`. Convert an `<img>` with `createImageBitmap()` first. See [createTexture()](https://developer.mozilla.org/en-US/docs/Web/API/GPUDevice/createTexture).

### Copy the source
<!-- {: .-snippet} -->

```js
device.queue.copyExternalImageToTexture(
  { source: image },
  { texture },
  [image.width, image.height]
)
```
<!-- {: data-highlight="copyExternalImageToTexture("} -->

**Accepts canvas, bitmap, or video.** Cross-origin sources need CORS approval. See [copyExternalImageToTexture()](https://developer.mozilla.org/en-US/docs/Web/API/GPUQueue/copyExternalImageToTexture).

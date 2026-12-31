---
title: How to sample a texture in a WebGPU shader
link_title: WebGPU texture sampling
subtitle: Bind texture view and sampler
category: Browser APIs
layout: snippet
parent: /webgpu
description: 'Bind `texture.createView()` and a `GPUSampler`, then call `textureSample(img, smp, uv)` in a WGSL fragment shader.'
created_at: 2026-12-06
updated: 2026-12-06
last_verified_with: "WGSL Candidate Recommendation Draft, Chromium 158."
last_verified_at: 2026-12-06
keywords: [WebGPU sampler, textureSample, texture view]
links:
  - title: WGSL texture functions
    url: https://www.w3.org/TR/WGSL/#texture-builtin-functions
  - title: WebGPU cheatsheet
    url: /webgpu
---

## Sample a texture
<!-- {: .-snippets} -->

### Create a sampler
<!-- {: .-snippet} -->

```js
const sampler = device.createSampler({
  magFilter: 'linear',
  minFilter: 'linear',
  addressModeU: 'repeat',
  addressModeV: 'repeat'
})
```
<!-- {: data-highlight="createSampler("} -->

**Sets filtering and wrapping.** Linear filtering needs a filterable texture format. See [createSampler()](https://developer.mozilla.org/en-US/docs/Web/API/GPUDevice/createSampler).

### Bind the view
<!-- {: .-snippet} -->

```js
const bindGroup = device.createBindGroup({
  layout: pipeline.getBindGroupLayout(0),
  entries: [
    { binding: 0,
      resource: texture.createView() },
    { binding: 1, resource: sampler }
  ]
})
```
<!-- {: data-highlight="createView()"} -->

**Binds the texture view.** The binding numbers match `@binding` in the WGSL shader. See [createBindGroup()](https://developer.mozilla.org/en-US/docs/Web/API/GPUDevice/createBindGroup).

### Sample in WGSL
<!-- {: .-snippet} -->

```wgsl
@group(0) @binding(0) var img: texture_2d<f32>;
@group(0) @binding(1) var smp: sampler;

@fragment
fn fs(@location(0) uv: vec2f)
    -> @location(0) vec4f {
  return textureSample(img, smp, uv);
}
```
<!-- {: data-highlight="textureSample("} -->

**Reads at texture coordinates.** `textureSample()` combines the texture and sampler at `uv`. See [WGSL texture functions](https://www.w3.org/TR/WGSL/#texture-builtin-functions).

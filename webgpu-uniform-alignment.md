---
title: How to align fields in a WebGPU uniform buffer
link_title: WebGPU uniform alignment
subtitle: Pack WGSL structs correctly
category: Browser APIs
layout: snippet
parent: /webgpu
description: 'Align the struct to 16 bytes: `vec3f` occupies bytes 0–11 and the following `f32` fills bytes 12–15.'
created_at: 2026-12-06
updated: 2026-12-06
last_verified_with: "WGSL Candidate Recommendation Draft, Chromium 158."
last_verified_at: 2026-12-06
keywords: [WGSL alignment, uniform buffer, vec3f padding]
links:
  - title: WGSL alignment and size
    url: https://www.w3.org/TR/WGSL/#alignment-and-size
  - title: WebGPU cheatsheet
    url: /webgpu
---

## Pack a struct
<!-- {: .-snippets} -->

### Declare the struct
<!-- {: .-snippet} -->

```wgsl
struct Params {
  color: vec3f,
  scale: f32
};
@group(0) @binding(0)
var<uniform> params: Params;
```
<!-- {: data-highlight="vec3f"} -->

**Aligns to 16 bytes.** `vec3f` starts at offset 0 with alignment 16; its size is 12, so `f32` fills bytes 12–15. This struct's size rounds up to its 16-byte alignment. See [WGSL alignment and size](https://www.w3.org/TR/WGSL/#alignment-and-size).

### Pack the buffer
<!-- {: .-snippet} -->

```js
device.queue.writeBuffer(
  uniform, 0,
  new Float32Array([0.25, 0.5, 0.75, 2])
)
```
<!-- {: data-highlight="Float32Array("} -->

**Matches the WGSL layout.** Four floats fill the 16-byte struct with no hidden padding. See [writeBuffer()](https://developer.mozilla.org/en-US/docs/Web/API/GPUQueue/writeBuffer).

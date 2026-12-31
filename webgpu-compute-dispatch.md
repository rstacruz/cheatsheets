---
title: How to dispatch a WebGPU compute shader
link_title: WebGPU compute dispatch
subtitle: Run workgroups on the GPU
category: Browser APIs
layout: snippet
parent: /webgpu
description: 'Run `pass.dispatchWorkgroups(Math.ceil(count / 64))` after setting a compute pipeline and bind group, then guard out-of-range IDs in WGSL.'
created_at: 2026-12-06
updated: 2026-12-06
last_verified_with: "WebGPU Candidate Recommendation Draft, WGSL Candidate Recommendation Draft, Chromium 158."
last_verified_at: 2026-12-06
keywords: [WebGPU compute, dispatchWorkgroups, workgroup_size]
links:
  - title: GPUComputePassEncoder.dispatchWorkgroups()
    url: https://developer.mozilla.org/en-US/docs/Web/API/GPUComputePassEncoder/dispatchWorkgroups
  - title: WebGPU cheatsheet
    url: /webgpu
---

## Dispatch compute work
<!-- {: .-snippets} -->

### Run the pass
<!-- {: .-snippet} -->

```js
const encoder = device.createCommandEncoder()
const pass = encoder.beginComputePass()

pass.setPipeline(pipeline)
pass.setBindGroup(0, bindGroup)
pass.dispatchWorkgroups(Math.ceil(count / 64))
pass.end()
device.queue.submit([encoder.finish()])
```
<!-- {: data-highlight="dispatchWorkgroups("} -->

**Rounds up the group count.** A `@workgroup_size(64)` shader runs 64 invocations per group. See [dispatchWorkgroups()](https://developer.mozilla.org/en-US/docs/Web/API/GPUComputePassEncoder/dispatchWorkgroups).

### Guard the tail
<!-- {: .-snippet} -->

```wgsl
@group(0) @binding(0)
var<storage, read_write> data: array<f32>;

@compute @workgroup_size(64)
fn main(
    @builtin(global_invocation_id) id: vec3u
) {
  if (id.x >= arrayLength(&data)) { return; }
  data[id.x] = data[id.x] * 2.0;
}
```
<!-- {: data-highlight="arrayLength(&data)"} -->

**Skips out-of-range IDs.** The last group may cover more invocations than there are array elements. See [WGSL compute shaders](https://www.w3.org/TR/WGSL/#compute-shader-stage).

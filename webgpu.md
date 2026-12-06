---
title: WebGPU
subtitle: modern browser graphics API
category: Browser APIs
tier: t2
logo: { set: icon-park-outline, name: chip }
keywords: [WebGPU, WGSL, render pipeline, compute shader]
intro: |
  WebGPU exposes modern GPU rendering and compute to JavaScript. This reference covers devices, buffers, WGSL, pipelines, passes, textures, and errors.
links:
  - title: WebGPU API
    url: https://developer.mozilla.org/en-US/docs/Web/API/WebGPU_API
  - title: WebGPU specification
    url: https://www.w3.org/TR/webgpu/
  - title: WGSL specification
    url: https://www.w3.org/TR/WGSL/
last_verified_with: "WebGPU Candidate Recommendation Draft, WGSL Candidate Recommendation Draft, Chromium 158."
last_verified_at: 2026-12-06
created_at: 2026-12-06
updated: 2026-12-06
fragments:
  - "navigator.gpu"
  - "requestAdapter()"
  - "requestDevice()"
  - "getPreferred"
  - "configure()"
  - "getCurrent"
  - "beginRender"
  - "draw(3)"
  - "dispatchWork"
  - "createBuffer()"
  - "COPY_DST"
  - "MAP_READ"
  - "mapAsync()"
  - "queue.submit()"
  - "@compute"
  - "@group(0)"
  - "textureSample"
  - "pushErrorScope"
---

## Get started

### Check support

```js
if (!navigator.gpu) {
  throw new Error('WebGPU needs a secure context')
}
```
<!-- {: data-highlight="navigator.gpu"} -->

WebGPU is available on HTTPS and localhost. `navigator.gpu` is undefined in other contexts or older browsers.

See: [Navigator.gpu](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/gpu)

### Request a device

```js
const adapter = await navigator.gpu.requestAdapter()
if (!adapter) throw new Error('No GPU adapter')

const device = await adapter.requestDevice()
const queue = device.queue
```
<!-- {: data-highlight="requestDevice("} -->

An adapter represents a GPU; a device creates resources and owns the queue. `requestDevice()` consumes the adapter, so request a new one for another device.

See: [GPUAdapter.requestDevice()](https://developer.mozilla.org/en-US/docs/Web/API/GPUAdapter/requestDevice)

### Configure a canvas

![A canvas is configured once, while each frame takes a fresh texture from getCurrentTexture() and presents it to the same surface](/assets/illustrations/webgpu-canvas-frame.svg "Configure once; every frame gets a fresh texture and presents it to the canvas.")
<!-- {: .-figure } -->

```js
const context = canvas.getContext('webgpu')
const format = navigator.gpu.getPreferredCanvasFormat()

context.configure({
  device,
  format,
  alphaMode: 'opaque'
})
```
<!-- {: data-highlight="context.configure("} -->

A `GPUCanvasContext` connects the canvas to the device. Each frame draws into a fresh `getCurrentTexture()`.

See: [GPUCanvasContext.configure()](https://developer.mozilla.org/en-US/docs/Web/API/GPUCanvasContext/configure)

### Vertex and fragment

```wgsl
@vertex
fn vs(@builtin(vertex_index) i: u32)
    -> @builtin(position) vec4f {
  var pos = array<vec2f, 3>(
    vec2f(0.0, 0.5),
    vec2f(-0.5, -0.5),
    vec2f(0.5, -0.5)
  );
  return vec4f(pos[i], 0.0, 1.0);
}

@fragment
fn fs() -> @location(0) vec4f {
  return vec4f(1.0, 0.4, 0.2, 1.0);
}
```
<!-- {: data-highlight="@vertex; @fragment"} -->

The vertex stage places corners; the fragment stage colors pixels between them. `vec2f` and `vec4f` are short WGSL aliases; `@location(0)` writes the first render target.

See: [WGSL specification](https://www.w3.org/TR/WGSL/)

### Render pipeline

```js
const pipeline = device.createRenderPipeline({
  layout: 'auto',
  vertex: { module, entryPoint: 'vs' },
  fragment: {
    module,
    entryPoint: 'fs',
    targets: [{ format }]
  },
  primitive: { topology: 'triangle-list' }
})
```
<!-- {: data-highlight="createRenderPipeline("} -->

A render pipeline packages the vertex and fragment shaders with the target format. `layout: 'auto'` infers bindings; `createRenderPipelineAsync()` avoids blocking.

See: [GPUDevice.createRenderPipeline()](https://developer.mozilla.org/en-US/docs/Web/API/GPUDevice/createRenderPipeline)

### Submit a frame

```js
const encoder = device.createCommandEncoder()
const pass = encoder.beginRenderPass({
  colorAttachments: [{
    view: context.getCurrentTexture().createView(),
    clearValue: [0, 0, 0, 1],
    loadOp: 'clear',
    storeOp: 'store'
  }]
})
pass.setPipeline(pipeline)
pass.draw(3)
pass.end()

device.queue.submit([encoder.finish()])
```
<!-- {: data-highlight="queue.submit("} -->

Passes record draw commands into a command buffer; `submit()` runs them once and presents the canvas.

See: [GPUCommandEncoder.beginRenderPass()](https://developer.mozilla.org/en-US/docs/Web/API/GPUCommandEncoder/beginRenderPass)

## Buffers

### Create and write

```js
const buffer = device.createBuffer({
  size: 16,
  usage: GPUBufferUsage.UNIFORM |
    GPUBufferUsage.COPY_DST
})

device.queue.writeBuffer(
  buffer, 0, new Float32Array([1, 2, 3, 4])
)
```
<!-- {: data-highlight="createBuffer(; writeBuffer("} -->

`writeBuffer()` needs `COPY_DST`. For typed arrays, its data offset and size count elements, not bytes.

See: [GPUQueue.writeBuffer()](https://developer.mozilla.org/en-US/docs/Web/API/GPUQueue/writeBuffer)

### Initialize at creation

```js
const buffer = device.createBuffer({
  size: 16,
  usage: GPUBufferUsage.STORAGE,
  mappedAtCreation: true
})

new Float32Array(buffer.getMappedRange()).set(data)
buffer.unmap()
```
<!-- {: data-highlight="mappedAtCreation"} -->

`mappedAtCreation` lets the CPU fill a buffer before the GPU uses it, without `MAP_READ` or `MAP_WRITE`. The size must be a multiple of four bytes.

See: [GPUDevice.createBuffer()](https://developer.mozilla.org/en-US/docs/Web/API/GPUDevice/createBuffer)

### Read back

![A storage buffer copied into a MAP_READ|COPY_DST staging buffer, mapped on the CPU as a Float32Array, then unmapped for reuse](/assets/illustrations/webgpu-buffer-readback.svg "Storage buffers are GPU-only: copy into a staging buffer, map it to read floats, then unmap so the next readback can reuse it.")
<!-- {: .-figure } -->

```js
const staging = device.createBuffer({
  size: bytes,
  usage: GPUBufferUsage.MAP_READ |
    GPUBufferUsage.COPY_DST
})

encoder.copyBufferToBuffer(src, 0, staging, 0, bytes)
device.queue.submit([encoder.finish()])

await staging.mapAsync(GPUMapMode.READ)
const values = new Float32Array(
  staging.getMappedRange().slice(0)
)
staging.unmap()
```
<!-- {: data-highlight="copyBufferToBuffer(; mapAsync("} -->

Storage buffers stay on the GPU. Copy results into a `MAP_READ` staging buffer, map after submit, read them, then unmap before reuse.

See: [GPUBuffer.mapAsync()](https://developer.mozilla.org/en-US/docs/Web/API/GPUBuffer/mapAsync)

### Buffer usages

| Usage | Allows |
| --- | --- |
| `MAP_READ` | CPU reads after mapping |
| `MAP_WRITE` | CPU writes via mapping |
| `COPY_DST` | `writeBuffer()` and copies in |
| `COPY_SRC` | Copies out to another buffer |
| --- | --- |
| `UNIFORM` | `var<uniform>` bindings |
| `STORAGE` | Read/write storage arrays |
| `VERTEX` | `setVertexBuffer()` input |
| `INDEX` | `setIndexBuffer()` input |

<!-- {: .-headers} -->

`MAP_READ` combines only with `COPY_DST`; `MAP_WRITE` combines only with `COPY_SRC`.

See: [GPUBuffer.usage](https://developer.mozilla.org/en-US/docs/Web/API/GPUBuffer/usage)

## Shaders

### Bindings

```wgsl
@group(0) @binding(0) var<uniform> params: Params;
@group(0) @binding(1) var<storage, read_write> out: array<f32>;
```
<!-- {: data-highlight="@binding(0)"} -->

Bindings connect shader variables to buffers and textures. `@group` picks the bind group slot; `@binding` picks its entry.

See: [GPUDevice.createBindGroupLayout()](https://developer.mozilla.org/en-US/docs/Web/API/GPUDevice/createBindGroupLayout)

### Struct layout

![Four 4-byte cells in one 16-byte slot: color spans bytes 0–11 and scale sits at 12](/assets/illustrations/webgpu-uniform-layout.svg "vec3f is 12 bytes but aligns to 16, so scale fills the row's last four bytes.")
<!-- {: .-figure } -->

#### WGSL

```wgsl
struct Params {
  color: vec3f,
  scale: f32
};
@group(0) @binding(0) var<uniform> params: Params;
```
<!-- {: data-highlight="vec3f"} -->

#### JavaScript

```js
device.queue.writeBuffer(
  uniform, 0, new Float32Array([0.25, 0.5, 0.75, 2])
)
```

`vec3f` aligns to 16 bytes but occupies 12, so the next `f32` fills the last four. This struct's size rounds up to its 16-byte alignment.

See: [WGSL alignment and layout](https://www.w3.org/TR/WGSL/#alignment-and-size)

### Compile errors

```js
const module = device.createShaderModule({ code })
const info = await module.getCompilationInfo()

for (const m of info.messages) {
  console.log(m.type, m.lineNum, m.message)
}
```
<!-- {: data-highlight="getCompilationInfo("} -->

`messages` reports WGSL errors and warnings with line numbers. An empty array means the module compiled.

See: [GPUShaderModule.getCompilationInfo()](https://developer.mozilla.org/en-US/docs/Web/API/GPUShaderModule/getCompilationInfo)

### Workgroup size

```wgsl
@group(0) @binding(0) var<storage, read_write> data: array<f32>;

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= arrayLength(&data)) { return; }
  data[id.x] = data[id.x] * 2.0;
}
```
<!-- {: data-highlight="@workgroup_size(64)"} -->

A workgroup is a fixed group of invocations dispatched together; 64 here. Guard against IDs past the array end when the count is not a multiple of 64.

See: [WGSL compute shaders](https://www.w3.org/TR/WGSL/#compute-shader-stage)

## Pipelines

### Compute pipeline

```js
const pipeline = device.createComputePipeline({
  layout: 'auto',
  compute: { module, entryPoint: 'main' }
})
```
<!-- {: data-highlight="createComputePipeline("} -->

A compute pipeline runs a shader without drawing. It needs a module and entry point; buffers arrive through bind groups.

See: [GPUDevice.createComputePipeline()](https://developer.mozilla.org/en-US/docs/Web/API/GPUDevice/createComputePipeline)

### Bind groups

```js
const bindGroup = device.createBindGroup({
  layout: pipeline.getBindGroupLayout(0),
  entries: [{
    binding: 0,
    resource: { buffer: params }
  }]
})
```
<!-- {: data-highlight="getBindGroupLayout("} -->

A bind group is the set of buffers and textures a shader uses. `layout: 'auto'` ties it to one pipeline; use an explicit layout to share bindings.

See: [GPUDevice.createBindGroup()](https://developer.mozilla.org/en-US/docs/Web/API/GPUDevice/createBindGroup)

### Draw geometry

```js
pass.setPipeline(pipeline)
pass.setBindGroup(0, bindGroup)
pass.setVertexBuffer(0, vertices)
pass.draw(3)
```
<!-- {: data-highlight="draw("} -->

`draw(3)` uses `vertex_index`; `drawIndexed()` reads indices from a buffer bound with `setIndexBuffer()`.

See: [GPURenderPassEncoder.draw()](https://developer.mozilla.org/en-US/docs/Web/API/GPURenderPassEncoder/draw)

### Dispatch workgroups

![Six workgroups hold 64 invocations each; invocation 159 is highlighted, and the last group's second half is hatched off because it runs past the array](/assets/illustrations/webgpu-workgroups.svg "ceil(count / 64) launches whole groups, so a partial tail group overshoots: the spare invocations must return before they touch data.")
<!-- {: .-figure } -->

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

One workgroup runs 64 invocations. Round up the group count; the tail guard is in [Workgroup size](#workgroup-size).

See: [GPUComputePassEncoder.dispatchWorkgroups()](https://developer.mozilla.org/en-US/docs/Web/API/GPUComputePassEncoder/dispatchWorkgroups)

### Explicit layouts

```js
const bgl = device.createBindGroupLayout({
  entries: [{
    binding: 0,
    visibility: GPUShaderStage.COMPUTE,
    buffer: { type: 'storage' }
  }]
})
const layout = device.createPipelineLayout({
  bindGroupLayouts: [bgl]
})
```
<!-- {: data-highlight="createBindGroupLayout("} -->

Explicit layouts cover cases auto inference misses, such as non-filtering samplers and unfilterable formats.

See: [GPUDevice.createBindGroupLayout()](https://developer.mozilla.org/en-US/docs/Web/API/GPUDevice/createBindGroupLayout)

## Textures

### Create a texture

```js
const texture = device.createTexture({
  size: [width, height],
  format: 'rgba8unorm',
  usage: GPUTextureUsage.RENDER_ATTACHMENT |
    GPUTextureUsage.TEXTURE_BINDING |
    GPUTextureUsage.COPY_DST |
    GPUTextureUsage.COPY_SRC
})
```
<!-- {: data-highlight="createTexture("} -->

Declare all usages at creation; a texture cannot gain a usage later. `size` takes an array or an object.

See: [GPUDevice.createTexture()](https://developer.mozilla.org/en-US/docs/Web/API/GPUDevice/createTexture)

### Sample in a shader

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

Sampling reads a color at texture coordinates. Bind group entries hold `texture.createView()` and a sampler created with `createSampler()`.

See: [WGSL texture functions](https://www.w3.org/TR/WGSL/#texture-builtin-functions)

### Upload an image

```js
device.queue.copyExternalImageToTexture(
  { source: image },
  { texture },
  [image.width, image.height]
)
```
<!-- {: data-highlight="copyExternalImageToTexture("} -->

The source can be a canvas, `ImageBitmap`, or video. The texture needs `COPY_DST` and `RENDER_ATTACHMENT`.

See: [GPUQueue.copyExternalImageToTexture()](https://developer.mozilla.org/en-US/docs/Web/API/GPUQueue/copyExternalImageToTexture)

### Copy to a buffer

![Each texture row is copied into its own buffer row, with padding after the pixels up to a 256-byte stride](/assets/illustrations/webgpu-texture-rows.svg "copyTextureToBuffer walks the rows one by one; bytesPerRow 256 pads each row's pixel data out to its stride.")
<!-- {: .-figure } -->

```js
const bytesPerRow =
  Math.ceil(width * 4 / 256) * 256

encoder.copyTextureToBuffer(
  { texture },
  { buffer, bytesPerRow },
  [width, height]
)
```
<!-- {: data-highlight="bytesPerRow"} -->

`bytesPerRow` is the smallest multiple of 256 that fits one row. The source needs `COPY_SRC`; a mapped buffer needs `COPY_DST | MAP_READ`.

See: [GPUCommandEncoder.copyTextureToBuffer()](https://developer.mozilla.org/en-US/docs/Web/API/GPUCommandEncoder/copyTextureToBuffer)

### Depth testing

#### Depth texture

```js
const depth = device.createTexture({
  size: [width, height],
  format: 'depth24plus',
  usage: GPUTextureUsage.RENDER_ATTACHMENT
})
```

#### Pipeline state

```js
depthStencil: {
  format: 'depth24plus',
  depthWriteEnabled: true,
  depthCompare: 'less'
}
```
<!-- {: data-highlight="depthCompare"} -->

Depth testing keeps nearer fragments when triangles overlap. Pass `{ view: depth.createView(), depthLoadOp: 'clear', depthStoreOp: 'store' }` as `depthStencilAttachment` in the render pass.

See: [GPUCommandEncoder.beginRenderPass()](https://developer.mozilla.org/en-US/docs/Web/API/GPUCommandEncoder/beginRenderPass)

## Errors

### Validate asynchronously

```js
device.pushErrorScope('validation')

device.createBuffer({ size: 16, usage: 0 })

const error = await device.popErrorScope()
console.log(error?.message)
// Buffer usages must not be 0.
```
<!-- {: data-highlight="pushErrorScope(; popErrorScope("} -->

GPU validation errors surface asynchronously. Scopes capture errors from later commands; `popErrorScope()` resolves to `null` when nothing failed.

See: [GPUDevice.popErrorScope()](https://developer.mozilla.org/en-US/docs/Web/API/GPUDevice/popErrorScope)

### Catch uncaptured errors

```js
device.addEventListener('uncapturederror', (event) => {
  console.error(event.error.message)
})
```
<!-- {: data-highlight="uncapturederror"} -->

Errors outside a scope fire this event. Use it for logging, not for control flow.

See: [WebGPU error handling](https://developer.mozilla.org/en-US/docs/Web/API/WebGPU_API#gpu_error_handling)

### Handle device loss

```js
device.lost.then((info) => {
  if (info.reason !== 'destroyed') {
    recreateDeviceAndResources()
  }
})
```
<!-- {: data-highlight="device.lost"} -->

`'destroyed'` follows an explicit `device.destroy()`. Other reasons need a new device and new resources.

See: [GPUDevice.lost](https://developer.mozilla.org/en-US/docs/Web/API/GPUDevice/lost)

### Check limits and features

```js
const adapter = await navigator.gpu.requestAdapter()
const device = await adapter.requestDevice({
  requiredFeatures: ['timestamp-query'],
  requiredLimits: { maxBufferSize: 2 ** 26 }
})
```
<!-- {: data-highlight="requiredFeatures; requiredLimits"} -->

Check `adapter.features.has()` and `adapter.limits` first; unsupported requests reject the promise.

See: [GPUAdapter.requestDevice()](https://developer.mozilla.org/en-US/docs/Web/API/GPUAdapter/requestDevice)

## Also see

- [WebGPU read buffer](./webgpu-read-buffer)
- [WebGPU compute dispatch](./webgpu-compute-dispatch)
- [WebGPU copy texture](./webgpu-copy-texture-to-buffer)
- [WebGPU error handling](./webgpu-error-handling)
- [WebGPU image to texture](./webgpu-image-to-texture)
- [WebGPU uniform alignment](./webgpu-uniform-alignment)
- [WebGPU texture sampling](./webgpu-texture-sampling)
<!-- {: .-also-see} -->

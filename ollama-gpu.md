---
title: How to select an Ollama GPU
link_title: Select Ollama GPU
subtitle: Pick NVIDIA, AMD, or Vulkan
logo: { set: icon-park-outline, name: cpu }
category: Agents
layout: snippet
parent: /ollama
description: "Run `CUDA_VISIBLE_DEVICES=0 ollama serve` to limit Ollama to one NVIDIA GPU; use UUIDs when device IDs vary."
last_verified_with: "Ollama 0.40.21."
created_at: 2026-11-30
updated: 2026-11-30
last_verified_at: 2026-12-05
links:
  - title: Hardware support
    url: https://docs.ollama.com/gpu.md
  - title: Local FAQ
    url: https://docs.ollama.com/faq.md
  - title: Ollama cheatsheet
    url: ./ollama
---

## Selecting GPUs
<!-- {: .-snippets} -->

### NVIDIA
<!-- {: .-snippet} -->

```bash
CUDA_VISIBLE_DEVICES=0 ollama serve
```
<!-- {: data-highlight="CUDA_VISIBLE_DEVICES"} -->

**Limits NVIDIA GPUs.** Use UUIDs from `nvidia-smi -L` when IDs vary. See [Hardware support](https://docs.ollama.com/gpu.md#gpu-selection).

### CPU only
<!-- {: .-snippet} -->

```bash
CUDA_VISIBLE_DEVICES=-1 ollama serve
```
<!-- {: data-highlight="-1"} -->

**Forces CPU on NVIDIA hosts.** An invalid GPU ID prevents discovery; AMD uses `ROCR_VISIBLE_DEVICES=-1`. See [Hardware support](https://docs.ollama.com/gpu.md#gpu-selection).

### AMD
<!-- {: .-snippet} -->

```bash
ROCR_VISIBLE_DEVICES=1 ollama serve
```
<!-- {: data-highlight="ROCR_VISIBLE_DEVICES"} -->

**Limits AMD ROCm GPUs.** Find device IDs with `rocminfo`. See [Hardware support](https://docs.ollama.com/gpu.md#gpu-selection-1).

### Vulkan
<!-- {: .-snippet} -->

```bash
GGML_VK_VISIBLE_DEVICES=1 ollama serve
```
<!-- {: data-highlight="GGML_VK_VISIBLE_DEVICES"} -->

**Picks a Vulkan GPU.** Set to `-1` to disable Vulkan devices. See [Hardware support](https://docs.ollama.com/gpu.md#gpu-selection-2).

### Check placement
<!-- {: .-snippet} -->

```bash
ollama ps
```
<!-- {: data-highlight="ollama ps"} -->

**Shows GPU and CPU split.** `PROCESSOR` reports 100% GPU, 100% CPU, or a mix. See [Local FAQ](https://docs.ollama.com/faq.md#how-can-i-tell-if-my-model-was-loaded-onto-the-gpu).

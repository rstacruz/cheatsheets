---
title: How to export a trained Unsloth model to GGUF
link_title: Export Unsloth model to GGUF
subtitle: Convert a checkpoint to GGUF
category: Python
layout: snippet
parent: /unsloth
description: "Run `unsloth export ./outputs/checkpoint-100 ./export-gguf --format gguf` to convert a trained checkpoint into a GGUF model."
created_at: 2026-12-09
updated: 2026-12-09
last_verified_at: 2026-12-09
last_verified_with: "Unsloth 2026.12.5, Desktop 0.1.931-beta."
keywords: [Unsloth, GGUF, fine-tuning, export]
links:
  - title: Saving to GGUF
    url: https://unsloth.ai/docs/basics/inference-and-deployment/saving-to-gguf
  - title: Unsloth cheatsheet
    url: /unsloth
---

## Export to GGUF
<!-- {: .-snippets} -->

### Export a checkpoint
<!-- {: .-snippet} -->

```sh
unsloth export ./outputs/checkpoint-100 \
  ./export-gguf --format gguf \
  --quantization q4_k_m
```
<!-- {: data-highlight="--format gguf"} -->

**Writes a GGUF model.** `q4_k_m` is the default; `q5_k_m`, `q8_0`, and `f16` also work. See [saving to GGUF](https://unsloth.ai/docs/basics/inference-and-deployment/saving-to-gguf).

### List checkpoints
<!-- {: .-snippet} -->

```sh
unsloth list-checkpoints --outputs-dir ./outputs
```
<!-- {: data-highlight="list-checkpoints"} -->

**Finds checkpoint paths.** Pass a printed checkpoint directory to `unsloth export`. See [export models](https://unsloth.ai/docs/new/studio/export).


### Export from Python
<!-- {: .-snippet} -->

```python
model.save_pretrained_gguf(
    "gguf_model", tokenizer,
    quantization_method="q4_k_m",
)
```
<!-- {: data-highlight="save_pretrained_gguf("} -->

**Saves locally from Python.** Use `push_to_hub_gguf` to upload instead. See [saving to GGUF](https://unsloth.ai/docs/basics/inference-and-deployment/saving-to-gguf).

---
title: How to quantize a GGUF model
link_title: Quantize a GGUF model
subtitle: Convert and shrink model weights
logo: { set: icon-park-outline, name: chip }
category: Agents
layout: snippet
parent: /llama-cpp
description: 'Run `llama quantize model-bf16.gguf model-Q4_K_M.gguf Q4_K_M` to shrink a GGUF model for local inference.'
last_verified_with: "llama.cpp 1.1.0-dev (b12970)."
created_at: 2026-12-05
updated: 2026-12-05
links:
  - title: Quantization guide
    url: https://github.com/ggml-org/llama.cpp/blob/master/tools/quantize/README.md
  - title: llama.cpp cheatsheet
    url: ./llama-cpp
---

## Quantizing
<!-- {: .-snippets} -->

### Quantize
<!-- {: .-snippet} -->

```bash
llama quantize model-bf16.gguf \
  model-Q4_K_M.gguf Q4_K_M
```

**Shrinks the model.** `Q4_K_M` trades some accuracy for a much smaller file. See [Quantization guide](https://github.com/ggml-org/llama.cpp/blob/master/tools/quantize/README.md).

### Convert to GGUF
<!-- {: .-snippet} -->

```bash
python convert_hf_to_gguf.py \
  --outfile model-bf16.gguf --outtype bf16 \
  --remote <org>/<model>
```

**Creates a high-precision GGUF.** Convert Hugging Face weights first if you do not have a GGUF yet. See [Quantization guide](https://github.com/ggml-org/llama.cpp/blob/master/tools/quantize/README.md).

### Preview the size
<!-- {: .-snippet} -->

```bash
llama quantize --dry-run model-bf16.gguf Q4_K_M
```

**Estimates the output.** A dry run skips writing the file. See [Quantization guide](https://github.com/ggml-org/llama.cpp/blob/master/tools/quantize/README.md).

### Keep more quality
<!-- {: .-snippet} -->

```bash
llama quantize --imatrix importance.dat \
  model-bf16.gguf model-Q4_K_M.gguf Q4_K_M
```

**Uses an importance matrix.** It improves accuracy at low bit widths. See [Quantization guide](https://github.com/ggml-org/llama.cpp/blob/master/tools/quantize/README.md).

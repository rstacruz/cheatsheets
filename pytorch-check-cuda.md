---
title: How to check if CUDA is available in PyTorch
link_title: Check CUDA
subtitle: GPU detection and device selection
logo: { set: icon-park-outline, name: speed }
category: Python
layout: snippet
parent: /pytorch
description: 'Run `torch.cuda.is_available()` to test for a GPU, then move the model and inputs with `.to(device)` so they share a device.'
last_verified_with: "PyTorch 2.15.0."
created_at: 2026-12-04
updated: 2026-12-04
links:
  - title: torch.cuda.is_available
    url: https://docs.pytorch.org/docs/stable/generated/torch.cuda.is_available.html
  - title: CUDA semantics
    url: https://docs.pytorch.org/docs/stable/notes/cuda.html
  - title: PyTorch cheatsheet
    url: /pytorch
---

## Check CUDA
<!-- {: .-snippets} -->

### Test for a GPU
<!-- {: .-snippet} -->

```python
import torch

torch.cuda.is_available()
# False
```
<!-- {: data-highlight="torch.cuda.is_available("} -->

**Returns a boolean.** `False` means a CUDA build cannot see a usable GPU; this output came from a CPU-only install. See [torch.cuda.is_available](https://docs.pytorch.org/docs/stable/generated/torch.cuda.is_available.html).

### Select a device
<!-- {: .-snippet} -->

```python
import torch
from torch import nn

model = nn.Linear(2, 2)
inputs = torch.randn(1, 2)
device = torch.device(
    "cuda" if torch.cuda.is_available()
    else "cpu"
)
device  # device(type='cpu')
model = model.to(device)
inputs = inputs.to(device)
```
<!-- {: data-highlight="torch.device("} -->

**Moves model and inputs together.** Every tensor in an operation must be on the same device, or PyTorch raises an error. See [CUDA semantics](https://docs.pytorch.org/docs/stable/notes/cuda.html).

### Inspect CUDA devices
<!-- {: .-snippet} -->

```python
torch.cuda.device_count()  # 0
torch.version.cuda         # None
```
<!-- {: data-highlight="torch.cuda.device_count(; torch.version.cuda"} -->

**Reports the visible devices.** A CUDA build reports its device count and the CUDA version it was compiled against; `None` here reflects the CPU-only wheel. See [CUDA semantics](https://docs.pytorch.org/docs/stable/notes/cuda.html).

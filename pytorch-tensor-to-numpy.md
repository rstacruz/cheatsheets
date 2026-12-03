---
title: How to convert a PyTorch tensor to NumPy
link_title: Tensor to NumPy
subtitle: Detach, move to CPU, convert
logo: { set: icon-park-outline, name: transfer-data }
category: Python
layout: snippet
parent: /pytorch
description: 'Call `t.detach().cpu().numpy()` to turn a PyTorch tensor into a NumPy array; a detached CPU tensor only needs `.numpy()`.'
last_verified_with: "PyTorch 2.15.0."
created_at: 2026-12-04
updated: 2026-12-04
links:
  - title: torch.Tensor.numpy
    url: https://docs.pytorch.org/docs/stable/generated/torch.Tensor.numpy.html
  - title: torch.from_numpy
    url: https://docs.pytorch.org/docs/stable/generated/torch.from_numpy.html
  - title: PyTorch cheatsheet
    url: /pytorch
---

## Tensor to NumPy
<!-- {: .-snippets} -->

### Convert a CPU tensor
<!-- {: .-snippet} -->

```python
import torch

t = torch.tensor([1, 2, 3])
t.numpy()  # array([1, 2, 3])
```
<!-- {: data-highlight=".numpy()"} -->

**Shares CPU memory.** NumPy sees the same buffer, so later changes to `t` show up in the array too. See [torch.Tensor.numpy](https://docs.pytorch.org/docs/stable/generated/torch.Tensor.numpy.html).

### Detach a tracked tensor
<!-- {: .-snippet} -->

```python
import torch

t = torch.tensor(2.0, requires_grad=True)
t.detach().numpy()
# array(2., dtype=float32)
```
<!-- {: data-highlight=".detach("} -->

**Drops the graph first.** `numpy()` fails on a tensor that requires grad; `detach()` gives a graph-free tensor sharing its data. See [detach](https://docs.pytorch.org/docs/stable/generated/torch.Tensor.detach.html).

### Move a CUDA tensor
<!-- {: .-snippet} -->

```python
import torch

t = torch.randn(2, device="cuda")
t.detach().cpu().numpy()
```
<!-- {: data-highlight=".cpu()"} -->

**Copies to host memory.** NumPy cannot read GPU memory directly, so move the tensor to CPU before calling `numpy()`. See [CUDA semantics](https://docs.pytorch.org/docs/stable/notes/cuda.html).

### Shared storage
<!-- {: .-snippet} -->

```python
import numpy as np
import torch

arr = np.array([1, 2, 3])
t = torch.from_numpy(arr)
arr[0] = 9
t.numpy()  # array([9, 2, 3])
```
<!-- {: data-highlight="from_numpy("} -->

**Shares the same buffer.** Call `arr.copy()` or `t.clone()` when you need independent data. See [torch.from_numpy](https://docs.pytorch.org/docs/stable/generated/torch.from_numpy.html).

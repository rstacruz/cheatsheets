---
title: PyTorch eval vs no_grad
link_title: Eval vs no_grad
subtitle: Layer behaviour vs gradient tracking
logo: { set: icon-park-outline, name: info }
category: Python
layout: snippet
parent: /pytorch
description: 'Use `model.eval()` for layer behaviour and `torch.no_grad()` or `torch.inference_mode()` to stop tracking gradients during evaluation.'
last_verified_with: "PyTorch 2.15.0."
created_at: 2026-12-04
updated: 2026-12-04
links:
  - title: torch.nn.Module.eval
    url: https://docs.pytorch.org/docs/stable/generated/torch.nn.Module.html#torch.nn.Module.eval
  - title: Inference mode
    url: https://docs.pytorch.org/docs/stable/notes/autograd.html#inference-mode
  - title: PyTorch cheatsheet
    url: /pytorch
---

## Eval vs no_grad
<!-- {: .-snippets} -->

### Evaluate a model
<!-- {: .-snippet} -->

```python
model.eval()
with torch.no_grad():
    preds = model(inputs).argmax(dim=1)
```
<!-- {: data-highlight="model.eval()"} -->

**Use both together.** `eval()` changes layer behaviour; `no_grad()` stops building a graph and saves memory. See [torch.nn.Module.eval](https://docs.pytorch.org/docs/stable/generated/torch.nn.Module.html#torch.nn.Module.eval).

### eval changes layer behaviour
<!-- {: .-snippet} -->

```python
import torch
from torch import nn

torch.manual_seed(0)
dropout = nn.Dropout(0.5)
x = torch.ones(4)
dropout.train()
dropout(x)  # tensor([0., 0., 2., 0.])
dropout.eval()
dropout(x)  # tensor([1., 1., 1., 1.])
```
<!-- {: data-highlight="dropout.eval()"} -->

**Switches dropout and BatchNorm.** `eval()` uses deterministic inference behaviour; it does not touch gradients. See [torch.nn.Module.eval](https://docs.pytorch.org/docs/stable/generated/torch.nn.Module.html#torch.nn.Module.eval).

### no_grad stops the graph
<!-- {: .-snippet} -->

```python
import torch
from torch import nn

model = nn.Linear(2, 2)
with torch.no_grad():
    out = model(torch.randn(1, 2))
out.requires_grad  # False
```
<!-- {: data-highlight="torch.no_grad("} -->

**Disables tracking locally.** The model stays in train mode; dropout still drops values inside this block. See [torch.no_grad](https://docs.pytorch.org/docs/stable/generated/torch.no_grad.html).

### Prefer inference_mode
<!-- {: .-snippet} -->

```python
import torch
from torch import nn

model = nn.Linear(2, 2)
with torch.inference_mode():
    out = model(torch.randn(1, 2))
out.requires_grad  # False
```
<!-- {: data-highlight="torch.inference_mode("} -->

**Stricter than no_grad.** Tensors created inside cannot be used in autograd later, which makes pure inference faster. See [Inference mode](https://docs.pytorch.org/docs/stable/notes/autograd.html#inference-mode).

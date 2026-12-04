---
title: How to freeze layers in PyTorch
link_title: Freeze layers
subtitle: Lock weights before fine-tuning
logo: { set: icon-park-outline, name: lock }
category: Python
layout: snippet
parent: /pytorch
description: 'Set `param.requires_grad_(False)` on layers you want to freeze, then pass only parameters with `requires_grad=True` to the optimizer.'
last_verified_with: "PyTorch 2.15.0."
created_at: 2026-12-04
updated: 2026-12-04
links:
  - title: Fine-tuning tutorial
    url: https://pytorch.org/tutorials/beginner/finetuning_torchvision_models_tutorial.html
  - title: Autograd mechanics
    url: https://docs.pytorch.org/docs/stable/notes/autograd.html
  - title: PyTorch cheatsheet
    url: /pytorch
---

## Freeze layers
<!-- {: .-snippets} -->

### Freeze a module
<!-- {: .-snippet} -->

```python
import torch
from torch import nn

model = nn.Sequential(
    nn.Linear(2, 2), nn.Linear(2, 2)
)
for p in model[0].parameters():
    p.requires_grad_(False)
trainable = sum(
    p.numel() for p in model.parameters()
    if p.requires_grad
)
trainable  # 6
```
<!-- {: data-highlight="requires_grad_("} -->

**Stops gradient computation.** `requires_grad_()` flips the flag on every parameter in the module; the 12-parameter model keeps 6 trainable weights. See [Autograd mechanics](https://docs.pytorch.org/docs/stable/notes/autograd.html).

### Optimize trainable weights
<!-- {: .-snippet} -->

```python
optimizer = torch.optim.AdamW(
    (p for p in model.parameters()
     if p.requires_grad),
    lr=1e-3,
)
len(optimizer.param_groups[0]["params"])
# 2
```
<!-- {: data-highlight="if p.requires_grad"} -->

**Excludes frozen weights.** Build the optimizer after freezing so it only receives parameters that can change. See [torch.optim](https://docs.pytorch.org/docs/stable/optim.html).

### Stop layer updates
<!-- {: .-snippet} -->

```python
from torch import nn

frozen = nn.BatchNorm1d(4)
frozen.eval()
```
<!-- {: data-highlight=".eval()"} -->

**Pauses running statistics.** BatchNorm still updates running statistics in train mode; Dropout stays active. Call `eval()` on frozen layers during training. See [Fine-tuning tutorial](https://pytorch.org/tutorials/beginner/finetuning_torchvision_models_tutorial.html).

### Unfreeze a module
<!-- {: .-snippet} -->

```python
for p in model[0].parameters():
    p.requires_grad_(True)
```
<!-- {: data-highlight="requires_grad_(True)"} -->

**Rebuilds the optimizer.** Newly trainable parameters are not in an optimizer created earlier, so construct it again. See [Autograd mechanics](https://docs.pytorch.org/docs/stable/notes/autograd.html).

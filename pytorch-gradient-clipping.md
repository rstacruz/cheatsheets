---
title: How to clip gradients in PyTorch
link_title: Clip gradients
subtitle: Cap exploding gradients
logo: { set: icon-park-outline, name: filter }
category: Python
layout: snippet
parent: /pytorch
description: 'Call `clip_grad_norm_(model.parameters(), 1.0)` after `backward()` and before `step()` to cap exploding gradients by norm.'
last_verified_with: "PyTorch 2.15.0."
created_at: 2026-12-04
updated: 2026-12-04
links:
  - title: clip_grad_norm_
    url: https://docs.pytorch.org/docs/stable/generated/torch.nn.utils.clip_grad_norm_.html
  - title: clip_grad_value_
    url: https://docs.pytorch.org/docs/stable/generated/torch.nn.utils.clip_grad_value_.html
  - title: PyTorch cheatsheet
    url: /pytorch
---

## Clip gradients
<!-- {: .-snippets} -->

### Clip by norm
<!-- {: .-snippet} -->

```python
import torch
from torch import nn

model = nn.Linear(2, 2)
loss = model(torch.ones(1, 2)).sum()
loss.backward()
total = nn.utils.clip_grad_norm_(
    model.parameters(), max_norm=1.0
)
total  # tensor(2.4495)
```
<!-- {: data-highlight="clip_grad_norm_("} -->

**Scales all gradients together.** The return value is the norm before clipping; gradients are scaled so the total norm is at most `max_norm`. See [clip_grad_norm_](https://docs.pytorch.org/docs/stable/generated/torch.nn.utils.clip_grad_norm_.html).

### Clip by value
<!-- {: .-snippet} -->

```python
model = nn.Linear(2, 2)
model(torch.ones(1, 2)).sum().backward()
nn.utils.clip_grad_value_(
    model.parameters(), clip_value=0.5
)
model.weight.grad.abs().max()
# tensor(0.5000)
```
<!-- {: data-highlight="clip_grad_value_("} -->

**Caps each element.** Values above `clip_value` become `clip_value` and values below its negative become that negative. See [clip_grad_value_](https://docs.pytorch.org/docs/stable/generated/torch.nn.utils.clip_grad_value_.html).

### Place it before the step
<!-- {: .-snippet} -->

```python
import torch
from torch import nn
from torch.nn.utils import clip_grad_norm_

model = nn.Linear(2, 2)
optimizer = torch.optim.AdamW(
    model.parameters()
)
loss = model(torch.ones(1, 2)).sum()

loss.backward()
clip_grad_norm_(model.parameters(), 1.0)
optimizer.step()
optimizer.zero_grad()
```
<!-- {: data-highlight="optimizer.step()"} -->

**Edits `.grad` in place.** Clip after `backward()` and before `step()`; clearing gradients first discards the values you want to clip. See [clip_grad_norm_](https://docs.pytorch.org/docs/stable/generated/torch.nn.utils.clip_grad_norm_.html).

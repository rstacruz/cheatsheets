---
title: How to save and load a PyTorch model
link_title: Save and load model
subtitle: State dicts and checkpoints
logo: { set: icon-park-outline, name: database-code }
category: Python
layout: snippet
parent: /pytorch
description: 'Use `torch.save(model.state_dict(), "model.pt")` then `model.load_state_dict(torch.load("model.pt", weights_only=True))` to persist weights.'
last_verified_with: "PyTorch 2.15.0."
created_at: 2026-12-04
updated: 2026-12-04
links:
  - title: torch.save
    url: https://docs.pytorch.org/docs/stable/generated/torch.save.html
  - title: torch.load
    url: https://docs.pytorch.org/docs/stable/generated/torch.load.html
  - title: PyTorch cheatsheet
    url: /pytorch
---

## Save and load
<!-- {: .-snippets} -->

### Save the weights
<!-- {: .-snippet} -->

```python
import torch
from torch import nn

model = nn.Sequential(nn.Linear(2, 2))
torch.save(model.state_dict(), "model.pt")
```
<!-- {: data-highlight="state_dict("} -->

**Stores only weights.** `state_dict()` saves tensors, not the model class, so rebuild the same architecture before loading. See [torch.save](https://docs.pytorch.org/docs/stable/generated/torch.save.html).

### Load the weights
<!-- {: .-snippet} -->

```python
import torch
from torch import nn

model = nn.Sequential(nn.Linear(2, 2))
state = torch.load(
    "model.pt", weights_only=True
)
model.load_state_dict(state)
# <All keys matched successfully>
```
<!-- {: data-highlight="load_state_dict("} -->

**Restores a matching model.** Keys must match exactly; pass `strict=False` to load a partial state. See [torch.load](https://docs.pytorch.org/docs/stable/generated/torch.load.html).

### Save a checkpoint
<!-- {: .-snippet} -->

```python
import torch
from torch import nn

model = nn.Sequential(nn.Linear(2, 2))
optimizer = torch.optim.AdamW(
    model.parameters()
)
torch.save(
    {
        "model": model.state_dict(),
        "optimizer": optimizer.state_dict(),
        "epoch": 3,
    },
    "checkpoint.pt",
)
checkpoint = torch.load(
    "checkpoint.pt", weights_only=True
)
checkpoint["epoch"]  # 3
```
<!-- {: data-highlight="torch.save("} -->

**Keeps training state.** Store the optimizer too when you plan to resume, then load both state dicts. See [Serialization](https://docs.pytorch.org/docs/stable/notes/serialization.html).

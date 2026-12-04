---
title: How to set a random seed in PyTorch
link_title: Set random seed
subtitle: Reproducible tensors and batches
logo: { set: icon-park-outline, name: refresh }
category: Python
layout: snippet
parent: /pytorch
description: 'Call `torch.manual_seed(0)` before creating tensors, and seed Python and NumPy too when other libraries generate randomness.'
last_verified_with: "PyTorch 2.15.0."
created_at: 2026-12-04
updated: 2026-12-04
links:
  - title: Reproducibility
    url: https://docs.pytorch.org/docs/stable/notes/randomness.html
  - title: torch.manual_seed
    url: https://docs.pytorch.org/docs/stable/generated/torch.manual_seed.html
  - title: PyTorch cheatsheet
    url: /pytorch
---

## Set random seed
<!-- {: .-snippets} -->

### Seed PyTorch
<!-- {: .-snippet} -->

```python
import torch

torch.manual_seed(42)
torch.randn(2)
# tensor([0.3367, 0.1288])
```
<!-- {: data-highlight="manual_seed("} -->

**Seeds the default generator.** Call it before creating tensors or models whose weights are initialized randomly. See [torch.manual_seed](https://docs.pytorch.org/docs/stable/generated/torch.manual_seed.html).

### Seed every source
<!-- {: .-snippet} -->

```python
import torch
import random
import numpy as np

random.seed(42)
np.random.seed(42)
torch.manual_seed(42)
```
<!-- {: data-highlight="random.seed(; np.random.seed("} -->

**Covers other generators.** Python and NumPy keep separate random state, so seed each library you use. See [Reproducibility](https://docs.pytorch.org/docs/stable/notes/randomness.html).

### Seed a DataLoader
<!-- {: .-snippet} -->

```python
import torch
from torch.utils.data import DataLoader

data = torch.arange(6)
for run in range(2):
    g = torch.Generator()
    g.manual_seed(0)
    loader = DataLoader(
        data, batch_size=3,
        shuffle=True, generator=g
    )
    print([b.tolist() for b in loader])
# [[5, 1, 0], [3, 2, 4]]
# [[5, 1, 0], [3, 2, 4]]
```
<!-- {: data-highlight="generator=g"} -->

**Keeps shuffled batches stable.** A dedicated generator avoids disturbing the global random stream. See [Reproducibility](https://docs.pytorch.org/docs/stable/notes/randomness.html).

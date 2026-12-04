---
title: PyTorch reshape vs view
link_title: Reshape vs view
subtitle: When each shape change works
logo: { set: icon-park-outline, name: layers }
category: Python
layout: snippet
parent: /pytorch
description: 'Use `.reshape()` when a view would fail on non-contiguous data; `.view()` is cheaper but requires compatible strides.'
last_verified_with: "PyTorch 2.15.0."
created_at: 2026-12-04
updated: 2026-12-04
links:
  - title: torch.Tensor.reshape
    url: https://docs.pytorch.org/docs/stable/generated/torch.Tensor.reshape.html
  - title: torch.Tensor.view
    url: https://docs.pytorch.org/docs/stable/generated/torch.Tensor.view.html
  - title: PyTorch cheatsheet
    url: /pytorch
---

## Reshape vs view
<!-- {: .-snippets} -->

### Use reshape
<!-- {: .-snippet} -->

```python
import torch

x = torch.arange(6)
x.reshape(2, 3)
# tensor([[0, 1, 2],
#         [3, 4, 5]])
```
<!-- {: data-highlight=".reshape("} -->

**Works on any tensor.** `reshape()` returns a view when strides allow it and copies the data otherwise. See [torch.Tensor.reshape](https://docs.pytorch.org/docs/stable/generated/torch.Tensor.reshape.html).

### Use view
<!-- {: .-snippet} -->

```python
import torch

x = torch.arange(6)
x.view(2, 3)
# tensor([[0, 1, 2],
#         [3, 4, 5]])
```
<!-- {: data-highlight=".view("} -->

**Shares the same storage.** `view()` needs strides compatible with the requested shape; a transpose often breaks a flatten view. See [torch.Tensor.view](https://docs.pytorch.org/docs/stable/generated/torch.Tensor.view.html).

### Handle non-contiguous data
<!-- {: .-snippet} -->

```python
import torch

x = torch.arange(6).reshape(2, 3)
y = x.transpose(0, 1)
y.is_contiguous()  # False
y.view(6)          # RuntimeError
y.reshape(6)
# tensor([0, 3, 1, 4, 2, 5])
```

**Transposes can break view.** `x.transpose(0, 1).view(3, 2)` works, but `view(6)` fails with `view size is not compatible with input tensor's size and stride`; `reshape()` copies when needed. See [torch.Tensor.reshape](https://docs.pytorch.org/docs/stable/generated/torch.Tensor.reshape.html).

### Infer one dimension
<!-- {: .-snippet} -->

```python
import torch

x = torch.arange(6)
x.reshape(2, -1).shape
# torch.Size([2, 3])
```
<!-- {: data-highlight="-1"} -->

**Computes the missing axis.** `-1` means infer that size from the element count; only one dimension may be `-1`. See [torch.Tensor.reshape](https://docs.pytorch.org/docs/stable/generated/torch.Tensor.reshape.html).

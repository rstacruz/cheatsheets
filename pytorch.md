---
title: PyTorch
subtitle: Tensor library for deep learning
logo: { set: simple-icons, name: pytorch }
category: Python
created_at: 2026-12-04
updated: 2026-12-04
last_verified_at: 2026-12-04
last_verified_with: "PyTorch 2.15.0."
tier: t2
fragments:
  - "torch.tensor("
  - "torch.randn("
  - "torch.zeros("
  - ".shape"
  - ".dtype"
  - ".reshape("
  - ".permute("
  - ".sum(dim="
  - ".requires_grad"
  - ".backward()"
  - "torch.no_grad("
  - "nn.Module"
  - "nn.Linear("
  - ".state_dict()"
  - "DataLoader("
  - "model.eval()"
  - "torch.compile("
  - "torch.device("
  - "manual_seed("
  - "autocast("
keywords: [PyTorch, torch.Tensor, autograd, torch.nn, DataLoader, torch.compile]
intro: |
  PyTorch is a Python library for tensor computation and neural networks with GPU acceleration and automatic differentiation.
links:
  - title: PyTorch documentation
    url: https://docs.pytorch.org/docs/stable/
  - title: Tutorials
    url: https://pytorch.org/tutorials/
  - title: GitHub repository
    url: https://github.com/pytorch/pytorch
---

## Get started

### Check your installation

```sh
pip install torch
```

#### Python

```python
import torch
torch.__version__
# '2.15.0+cpu'
```
<!-- {: data-highlight="torch.__version__"} -->

The `+cpu` suffix marks a CPU-only wheel.

See: [Installation](https://pytorch.org/get-started/locally/)

### Create tensors

```python
import torch

x = torch.tensor([[1., 2.], [3., 4.]])
torch.zeros(2, 3)
torch.ones_like(x)
torch.randn(2, 3)
torch.arange(0, 10, 2)
torch.eye(3)
```

`tensor()` copies data; most factories default to `torch.float32`, while integer `arange()` calls return `torch.int64` and `ones_like()` inherits the input dtype.

See: [Creating tensors](https://docs.pytorch.org/docs/stable/tensors.html)

### Inspect a tensor

```python
x.shape          # torch.Size([2, 2])
x.dtype          # torch.float32
x.device         # device(type='cpu')
x.numel()        # 4
```
<!-- {: data-highlight=".shape; .dtype; .device; .numel("} -->

Use `x.item()` only when the tensor holds exactly one element.

See: [Tensor attributes](https://docs.pytorch.org/docs/stable/tensor_attributes.html)

### Choose a device

```python
device = torch.device(
    "cuda" if torch.cuda.is_available() else "cpu"
)
model = model.to(device)
inputs = inputs.to(device)
```
<!-- {: data-highlight="torch.device("} -->

The model and every input must live on the same device.

See: [CUDA semantics](https://docs.pytorch.org/docs/stable/notes/cuda.html)

## Tensors

### Index and slice

```python
x = torch.arange(12).reshape(3, 4)
x[0]             # tensor([0, 1, 2, 3])
x[:, 1]          # tensor([1, 5, 9])
x[1:3, :2]       # tensor([[4, 5], [8, 9]])
x[x > 7]         # tensor([ 8,  9, 10, 11])
```
<!-- {: data-highlight="x[0]; x[:, 1]; x[x > 7]"} -->

A boolean mask selects every position where the condition is true.

See: [Tensors tutorial](https://docs.pytorch.org/tutorials/beginner/basics/tensorqs_tutorial.html)

### Reshape

```python
x.view(2, 6)      # needs contiguous data
x.reshape(6, 2)   # copies when needed
x.flatten()
x.squeeze()       # drop size-1 dimensions
x.unsqueeze(0)    # add a size-1 dimension
```
<!-- {: data-highlight=".reshape("} -->

`reshape()` works on any tensor; `view()` may raise on a non-contiguous one.

See: [reshape](https://docs.pytorch.org/docs/stable/generated/torch.Tensor.reshape.html)

### Transpose dimensions

```python
x.T               # 2-D only
x.transpose(0, 1) # swap two dimensions
x.permute(1, 0)   # reorder every dimension
```
<!-- {: data-highlight=".T; .transpose(; .permute("} -->

Use `permute()` for three or more dimensions; `.T` reverses all axes.

See: [permute](https://docs.pytorch.org/docs/stable/generated/torch.Tensor.permute.html)

### Math and reductions

```python
a = torch.ones(2, 3)
b = torch.ones(3, 4)
(a @ b).shape     # torch.Size([2, 4])
a.sum()           # tensor(6.)
a.mean()          # tensor(1.)
a.argmax(dim=1)   # index per row
```
<!-- {: data-highlight="@; .sum("} -->

Operations without `_` return new tensors; `dim` collapses one axis.

See: [matmul](https://docs.pytorch.org/docs/stable/generated/torch.matmul.html)

### NumPy interchange

```python
import numpy as np

arr = np.array([1, 2, 3])
t = torch.from_numpy(arr)
arr[0] = 9
t                # tensor([9, 2, 3])
t.numpy()
```
<!-- {: data-highlight="from_numpy(; .numpy()"} -->

Both objects share memory; copy the array before `from_numpy()` or use `t.clone()` afterward.

See: [torch.from_numpy](https://docs.pytorch.org/docs/stable/generated/torch.from_numpy.html)

## Combine tensors

### Broadcasting

```python
x = torch.randn(3, 4)
x + torch.randn(4)     # (3, 4) + (4,)
x + torch.randn(3, 1)  # (3, 4) + (3, 1)
```

Trailing dimensions line up, and a size of 1 stretches to match.

See: [Broadcasting semantics](https://docs.pytorch.org/docs/stable/notes/broadcasting.html)

### Concatenate and stack

```python
a = torch.arange(3)
torch.cat([a, a])   # shape (6,)
torch.stack([a, a]) # shape (2, 3)
```
<!-- {: data-highlight="torch.cat(; torch.stack("} -->

`cat()` joins along an existing axis; `stack()` inserts a new one.

See: [cat](https://docs.pytorch.org/docs/stable/generated/torch.cat.html), [stack](https://docs.pytorch.org/docs/stable/generated/torch.stack.html)

## Autograd

### Track gradients

```python
w = torch.tensor(2.0, requires_grad=True)
y = w**2
y.backward()
w.grad            # tensor(4.)
```
<!-- {: data-highlight="requires_grad=True"} -->

Only floating-point and complex tensors can require gradients.

See: [Autograd mechanics](https://docs.pytorch.org/docs/stable/notes/autograd.html)

### Stop tracking

```python
with torch.no_grad():
    y = w * 3
y.requires_grad   # False
```
<!-- {: data-highlight="torch.no_grad("} -->

Use this for inference or for updates that must not enter the graph.

See: [torch.no_grad](https://docs.pytorch.org/docs/stable/generated/torch.no_grad.html)

### Detach a tensor

```python
z = w.detach()   # shares data, leaves the graph
z.requires_grad  # False
```
<!-- {: data-highlight=".detach("} -->

Detaching keeps the values but drops the connection to `w`.

See: [detach](https://docs.pytorch.org/docs/stable/generated/torch.Tensor.detach.html)

## Neural networks

### Build a module

```python
import torch.nn as nn
import torch.nn.functional as F

class Net(nn.Module):
    def __init__(self):
        super().__init__()
        self.fc1 = nn.Linear(4, 8)
        self.fc2 = nn.Linear(8, 3)

    def forward(self, x):
        return self.fc2(F.relu(self.fc1(x)))

model = Net()
model(torch.randn(2, 4)).shape  # torch.Size([2, 3])
```
<!-- {: data-highlight="nn.Module"} -->

`forward()` defines the call; `parameters()` finds every registered weight.

See: [nn.Module](https://docs.pytorch.org/docs/stable/generated/torch.nn.Module.html)

### Stack layers

```python
model = nn.Sequential(
    nn.Linear(4, 8),
    nn.ReLU(),
    nn.Linear(8, 3),
)
model(torch.randn(2, 4)).shape  # torch.Size([2, 3])
```
<!-- {: data-highlight="nn.Sequential("} -->

`Sequential` runs its modules in order with no custom `forward()`.

See: [nn.Sequential](https://docs.pytorch.org/docs/stable/generated/torch.nn.Sequential.html)

### Freeze layers

```python
from torch import optim

for param in model.fc1.parameters():
    param.requires_grad_(False)

opt = optim.AdamW(
    p for p in model.parameters() if p.requires_grad
)
```
<!-- {: data-highlight="requires_grad_("} -->

Pass only trainable parameters to the optimizer after freezing.

See: [Fine-tuning tutorial](https://pytorch.org/tutorials/beginner/finetuning_torchvision_models_tutorial.html)

### Common layers

| Layer                   | Effect                         |
| ----------------------- | ------------------------------ |
| `nn.Linear(4, 8)`       | Dense layer, 4 inputs to 8     |
| `nn.Conv2d(3, 16, 3)`   | 2-D convolution, 3 to 16 maps  |
| `nn.MaxPool2d(2)`       | Halve each spatial dimension   |
| `nn.Dropout(0.5)`       | Drop half the activations      |
| `nn.BatchNorm1d(8)`     | Normalize 8 features per batch |
| `nn.Embedding(1000, 8)` | Map 1000 IDs to 8 dimensions   |

Layers are modules; their weights are registered on the parent.

See: [Neural network layers](https://docs.pytorch.org/docs/stable/nn.html)

### Loss functions

| Loss                     | Use                                |
| ------------------------ | ---------------------------------- |
| `nn.CrossEntropyLoss()`  | Class indices, multi-class         |
| `nn.MSELoss()`           | Continuous regression targets      |
| `nn.BCEWithLogitsLoss()` | Binary targets with raw logits     |
| `nn.NLLLoss()`           | Log probabilities from log-softmax |

`CrossEntropyLoss` applies log-softmax itself, so pass raw logits.

See: [Loss functions](https://docs.pytorch.org/docs/stable/nn.html#loss-functions)

## Training

### Training loop

```python
model.train()
for inputs, labels in loader:
    optimizer.zero_grad()
    loss = loss_fn(model(inputs), labels)
    loss.backward()
    optimizer.step()
```
<!-- {: data-highlight="model.train()"} -->

`train()` enables layers such as dropout and batch normalization.

See: [Training a classifier](https://pytorch.org/tutorials/beginner/blitz/cifar10_tutorial.html)

### Optimizers

```python
from torch import optim

optimizer = optim.AdamW(
    model.parameters(), lr=1e-3
)
optimizer.zero_grad()
```

#### Options

| Optimizer     | Typical use                      |
| ------------- | -------------------------------- |
| `optim.SGD`   | Plain gradient descent           |
| `optim.Adam`  | Adaptive per-parameter rates     |
| `optim.AdamW` | Adam with decoupled weight decay |

Construct the optimizer after the model so it receives the right weights.

See: [torch.optim](https://docs.pytorch.org/docs/stable/optim.html)

### Accumulate gradients

```python
for i, (inputs, labels) in enumerate(loader):
    loss = loss_fn(model(inputs), labels)
    (loss / 4).backward()
    if (i + 1) % 4 == 0:
        optimizer.step()
        optimizer.zero_grad()
```

Dividing by the number of steps keeps the gradient scale comparable.

See: [Autograd mechanics](https://docs.pytorch.org/docs/stable/notes/autograd.html)

### Clip gradients

```python
from torch.nn.utils import clip_grad_norm_

loss.backward()
clip_grad_norm_(model.parameters(), max_norm=1.0)
optimizer.step()
```
<!-- {: data-highlight="clip_grad_norm_("} -->

Clipping by norm limits exploding gradients before each optimizer step.

See: [clip_grad_norm_](https://docs.pytorch.org/docs/stable/generated/torch.nn.utils.clip_grad_norm_.html)

### Evaluate and predict

```python
model.eval()
with torch.inference_mode():
    logits = model(inputs)
    preds = logits.argmax(dim=1)
```
<!-- {: data-highlight="model.eval(); .argmax(; torch.inference_mode("} -->

`eval()` freezes dropout and batch statistics for consistent predictions.

See: [Inference mode](https://docs.pytorch.org/docs/stable/notes/autograd.html#inference-mode)

### Save and load weights

```python
torch.save(model.state_dict(), "model.pt")

model.load_state_dict(
    torch.load("model.pt", weights_only=True)
)
```
<!-- {: data-highlight="state_dict(; load_state_dict("} -->

`weights_only=True` blocks arbitrary code; still load only files you trust.

See: [Saving and loading models](https://docs.pytorch.org/docs/stable/generated/torch.save.html)

## Data loading

### Wrap tensors in a dataset

```python
from torch.utils.data import TensorDataset

pairs = TensorDataset(xs, ys)
len(pairs), pairs[0]
```
<!-- {: data-highlight="TensorDataset("} -->

`TensorDataset` pairs tensors that share their first dimension.

See: [TensorDataset](https://docs.pytorch.org/docs/stable/data.html#torch.utils.data.TensorDataset)

### Custom dataset

```python
from torch.utils.data import Dataset

class Pairs(Dataset):
    def __init__(self, xs, ys):
        self.xs, self.ys = xs, ys

    def __len__(self):
        return len(self.xs)

    def __getitem__(self, i):
        return self.xs[i], self.ys[i]
```
<!-- {: data-highlight="__getitem__("} -->

A dataset supplies its length and one sample per integer index.

See: [Dataset](https://docs.pytorch.org/docs/stable/data.html#torch.utils.data.Dataset)

### Batch and shuffle

```python
from torch.utils.data import DataLoader

loader = DataLoader(
    pairs, batch_size=32, shuffle=True,
    num_workers=2,
)
x_batch, y_batch = next(iter(loader))
```
<!-- {: data-highlight="batch_size=32; shuffle=True"} -->

Shuffle training data; keep validation data in a fixed order.

See: [DataLoader](https://docs.pytorch.org/docs/stable/data.html#torch.utils.data.DataLoader)

### Reproducible runs

```python
import torch
import random
import numpy as np

random.seed(0)
np.random.seed(0)
torch.manual_seed(0)
torch.use_deterministic_algorithms(True)
```
<!-- {: data-highlight="manual_seed("} -->

Deterministic algorithms can be slower or reject an unsupported operation.

See: [Reproducibility](https://docs.pytorch.org/docs/stable/notes/randomness.html)

## Performance

### Compile a model

```python
compiled = torch.compile(model)
compiled(inputs)
```
<!-- {: data-highlight="torch.compile("} -->

The first calls are slower while the graph is compiled; shapes that vary trigger recompiles.

See: [torch.compile](https://docs.pytorch.org/docs/stable/generated/torch.compile.html)

### Use autocast

```python
with torch.autocast("cuda", dtype=torch.bfloat16):
    loss = loss_fn(model(inputs), labels)
```
<!-- {: data-highlight="torch.autocast("} -->

`bfloat16` keeps most values accurate without a scaler.

See: [Automatic mixed precision](https://docs.pytorch.org/docs/stable/amp.html)

### Scale float16 gradients

```python
scaler = torch.amp.GradScaler("cuda")
scaler.scale(loss).backward()
scaler.step(optimizer)
scaler.update()
```
<!-- {: data-highlight="GradScaler("} -->

A scaler prevents small `float16` gradients from underflowing to zero.

See: [Automatic mixed precision](https://docs.pytorch.org/docs/stable/amp.html)

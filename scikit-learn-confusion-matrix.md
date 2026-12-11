---
title: How to read a confusion matrix in scikit-learn
link_title: Confusion matrix
subtitle: True rows, predicted columns
description: '`confusion_matrix(y_true, y_pred)` counts predictions per true and predicted label pair, with correct predictions on the diagonal.'
layout: snippet
parent: /scikit-learn
category: Python
logo: { src: /assets/logos/scikit-learn.svg }
created_at: 2026-12-12
updated: 2026-12-12
last_verified_with: "scikit-learn 1.10.0."
links:
  - title: confusion_matrix API
    url: https://scikit-learn.org/stable/modules/generated/sklearn.metrics.confusion_matrix.html
  - title: Classification metrics guide
    url: https://scikit-learn.org/stable/modules/model_evaluation.html
  - title: scikit-learn cheatsheet
    url: /scikit-learn
---

## Reading a confusion matrix
<!-- {: .-snippets} -->

### Build the matrix

<!-- {: .-snippet} -->

```python
import numpy as np

from sklearn.metrics import (
    confusion_matrix,
)

y_true = np.array([0, 0, 1, 1, 2, 2])
y_pred = np.array([0, 1, 1, 1, 2, 0])

matrix = confusion_matrix(
    y_true, y_pred,
)
matrix
# array([[1, 1, 0],
#        [0, 2, 0],
#        [1, 0, 1]])
```
<!-- {: data-highlight="confusion_matrix"} -->

**Rows true, columns predicted.** The diagonal counts correct predictions; off-diagonal cells count each mix-up. See [confusion_matrix](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.confusion_matrix.html).

### Reorder the labels

<!-- {: .-snippet} -->

```python
confusion_matrix(
    y_true, y_pred, labels=[2, 1, 0],
)
# array([[1, 0, 1],
#        [0, 2, 0],
#        [0, 1, 1]])
```
<!-- {: data-highlight="labels=[2, 1, 0]"} -->

**Sets row and column order.** `labels` fixes the label order for both axes instead of sorting values. See [confusion_matrix](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.confusion_matrix.html).

### Count correct predictions

<!-- {: .-snippet} -->

```python
np.diag(matrix)
# array([1, 2, 1])

np.diag(matrix).sum()
# 4
```
<!-- {: data-highlight="np.diag"} -->

**Reads the diagonal.** Diagonal entries are per-class correct counts; their sum is total correct predictions. See [confusion_matrix](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.confusion_matrix.html).

### Normalize by true count

<!-- {: .-snippet} -->

```python
normalized = confusion_matrix(
    y_true, y_pred, normalize="true",
)
normalized.round(2)
# array([[0.5, 0.5, 0. ],
#        [0. , 1. , 0. ],
#        [0.5, 0. , 0.5]])
```
<!-- {: data-highlight="normalize"} -->

**Shows per-class recall.** `normalize="true"` divides each row by its true-label count, so rows sum to 1. See [ConfusionMatrixDisplay](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.ConfusionMatrixDisplay.html).

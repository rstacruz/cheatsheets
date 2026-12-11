---
title: How to split training and test data in scikit-learn
link_title: Train/test split
subtitle: Hold out test data
description: '`train_test_split(X, y, test_size=0.2, random_state=42)` holds out 20% of rows for scoring; add `stratify=y` to keep class proportions.'
layout: snippet
parent: /scikit-learn
category: Python
logo: { src: /assets/logos/scikit-learn.svg }
created_at: 2026-12-12
updated: 2026-12-12
last_verified_with: "scikit-learn 1.10.0."
links:
  - title: train_test_split API
    url: https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.train_test_split.html
  - title: Model selection guide
    url: https://scikit-learn.org/stable/model_selection.html
  - title: scikit-learn cheatsheet
    url: /scikit-learn
---

## Splitting data
<!-- {: .-snippets} -->

### Split randomly

<!-- {: .-snippet} -->

```python
import numpy as np

from sklearn.datasets import load_iris
from sklearn.model_selection import (
    train_test_split,
)

X, y = load_iris(return_X_y=True)

X_train, X_test, y_train, y_test = (
    train_test_split(
        X, y, test_size=0.2,
        random_state=42,
    )
)

X_test.shape
# (30, 4)
```
<!-- {: data-highlight="train_test_split("} -->

**Holds out test rows.** `test_size=0.2` sends 20% to test; `random_state` makes the split repeatable. See [train_test_split](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.train_test_split.html).

### Stratify a classification split

<!-- {: .-snippet} -->

```python
X_train, X_test, y_train, y_test = (
    train_test_split(
        X, y, test_size=0.2,
        random_state=42, stratify=y,
    )
)

np.bincount(y_test)
# array([10, 10, 10])
```
<!-- {: data-highlight="stratify=y"} -->

**Mirrors class proportions.** `stratify=y` keeps each class at its overall share in both parts. See [train_test_split](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.train_test_split.html).

### Split a DataFrame

<!-- {: .-snippet} -->

```python
frame, target = load_iris(
    return_X_y=True, as_frame=True,
)

train_test_split(
    frame, target,
    test_size=0.2, random_state=42,
)[0].shape
# (120, 4)
```
<!-- {: data-highlight="as_frame=True"} -->

**Keeps column names.** Splitting a DataFrame returns DataFrames, so downstream code can use column names. See [train_test_split](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.train_test_split.html).

### Keep the row order

<!-- {: .-snippet} -->

```python
X_train, X_test, y_train, y_test = (
    train_test_split(
        X, y, test_size=0.2,
        shuffle=False,
    )
)

y_test[:3]
# array([2, 2, 2])
```
<!-- {: data-highlight="shuffle=False"} -->

**Skips the shuffle.** `shuffle=False` takes the last rows as test, which suits time-ordered data. See [train_test_split](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.train_test_split.html).

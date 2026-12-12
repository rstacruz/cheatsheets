---
title: How to scale features in scikit-learn without leakage
link_title: Scale features
subtitle: Standardize numeric columns
description: '`StandardScaler().fit(X_train)` learns means from training rows only, then `transform(X_test)` applies them to held-out rows without leakage.'
layout: snippet
parent: /scikit-learn
category: Python
logo: { src: /assets/logos/scikit-learn.svg }
created_at: 2026-12-12
updated: 2026-12-12
last_verified_with: "scikit-learn 1.10.0."
links:
  - title: StandardScaler API
    url: https://scikit-learn.org/stable/modules/generated/sklearn.preprocessing.StandardScaler.html
  - title: Preprocessing guide
    url: https://scikit-learn.org/stable/modules/preprocessing.html
  - title: scikit-learn cheatsheet
    url: /scikit-learn
---

## Scaling features
<!-- {: .-snippets} -->

### Fit on training data

<!-- {: .-snippet} -->

```python
import numpy as np

from sklearn.preprocessing import StandardScaler

train = np.array(
    [[1., 10.], [2., 20.], [3., 30.]]
)

scaler = StandardScaler()
scaler.fit(train)

scaler.mean_
# array([2., 20.])
```
<!-- {: data-highlight=".fit("} -->

**Learns training statistics.** `fit()` stores each column's mean and scale from training rows only, so test rows never influence the scaling. See [StandardScaler](https://scikit-learn.org/stable/modules/generated/sklearn.preprocessing.StandardScaler.html).

### Transform held-out data

<!-- {: .-snippet} -->

```python
scaler.transform([[4., 40.]])
# array([[2.44948974, 2.44948974]])
```
<!-- {: data-highlight="transform"} -->

**Applies stored statistics.** `transform()` reuses the training mean and scale, so test rows cannot leak into fitting. See [StandardScaler](https://scikit-learn.org/stable/modules/generated/sklearn.preprocessing.StandardScaler.html).

### Scale inside a pipeline

<!-- {: .-snippet} -->

```python
from sklearn.datasets import load_iris
from sklearn.model_selection import (
    train_test_split,
)
from sklearn.pipeline import make_pipeline
from sklearn.linear_model import (
    LogisticRegression,
)

X, y = load_iris(return_X_y=True)
X_train, X_test, y_train, y_test = (
    train_test_split(
        X, y, test_size=0.2,
        random_state=42,
    )
)

pipe = make_pipeline(
    StandardScaler(),
    LogisticRegression(max_iter=1000),
)
pipe.fit(X_train, y_train)

pipe.score(X_test, y_test)
# 1.0
```
<!-- {: data-highlight="make_pipeline("} -->

**Fits as one estimator.** A pipeline refits the scaler inside each training fold, preventing leakage during validation. See [Pipeline](https://scikit-learn.org/stable/modules/generated/sklearn.pipeline.Pipeline.html).

### Check the fitted values

<!-- {: .-snippet} -->

```python
scaler.scale_.round(3)
# array([0.816, 8.165])
```
<!-- {: data-highlight="scale_"} -->

**Shows per-column spread.** `mean_` and `scale_` are the fitted statistics `transform()` applies to new rows. See [StandardScaler](https://scikit-learn.org/stable/modules/generated/sklearn.preprocessing.StandardScaler.html).

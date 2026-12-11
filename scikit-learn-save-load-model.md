---
title: How to save and load a scikit-learn model
link_title: Save and load model
subtitle: Persist fitted pipelines
description: '`joblib.dump(pipe, "model.joblib")` saves a fitted pipeline; `joblib.load("model.joblib")` restores it for `predict()` in a new process.'
layout: snippet
parent: /scikit-learn
category: Python
logo: { src: /assets/logos/scikit-learn.svg }
created_at: 2026-12-12
updated: 2026-12-12
last_verified_with: "scikit-learn 1.10.0."
links:
  - title: Model persistence guide
    url: https://scikit-learn.org/stable/modules/model_persistence.html
  - title: joblib documentation
    url: https://joblib.readthedocs.io/en/stable/
  - title: scikit-learn cheatsheet
    url: /scikit-learn
---

## Saving and loading models
<!-- {: .-snippets} -->

### Save a fitted pipeline

<!-- {: .-snippet} -->

```python
import joblib

from sklearn.datasets import load_iris
from sklearn.pipeline import (
    make_pipeline,
)
from sklearn.preprocessing import (
    StandardScaler,
)
from sklearn.linear_model import (
    LogisticRegression,
)

X, y = load_iris(return_X_y=True)

pipe = make_pipeline(
    StandardScaler(),
    LogisticRegression(max_iter=1000),
)
pipe.fit(X, y)

joblib.dump(pipe, "model.joblib")
# ['model.joblib']
```
<!-- {: data-highlight="joblib.dump"} -->

**Serializes the fitted pipeline.** Save the whole pipeline so preprocessing and the estimator load together. See [Model persistence](https://scikit-learn.org/stable/modules/model_persistence.html).

### Load and predict

<!-- {: .-snippet} -->

```python
loaded = joblib.load(
    "model.joblib",
)

loaded.predict(X[:3])
# array([0, 0, 0])
```
<!-- {: data-highlight="joblib.load; .predict("} -->

**Restores a ready model.** `load()` returns the fitted pipeline, which can predict without any refitting. See [Model persistence](https://scikit-learn.org/stable/modules/model_persistence.html).

### Compress a large model

<!-- {: .-snippet} -->

```python
joblib.dump(pipe, "model.joblib",
            compress=3)
# ['model.joblib']
```
<!-- {: data-highlight="compress=3"} -->

**Shrinks the file.** `compress=3` trades save time for a smaller artifact; loading is unchanged. See [Model persistence](https://scikit-learn.org/stable/modules/model_persistence.html).

### Match the library version

<!-- {: .-snippet} -->

```python
import sklearn

sklearn.__version__
# '1.10.0'
```
<!-- {: data-highlight="__version__"} -->

**Pins the environment.** Load artifacts with the same scikit-learn version that saved them where possible. See [Model persistence](https://scikit-learn.org/stable/modules/model_persistence.html).

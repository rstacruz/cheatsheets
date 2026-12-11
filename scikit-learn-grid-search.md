---
title: How to tune hyperparameters with GridSearchCV in scikit-learn
link_title: Grid search tuning
subtitle: Search parameter grids
description: '`GridSearchCV(estimator, param_grid, cv=3)` tries every parameter combination by cross-validation and refits the best one on all rows.'
layout: snippet
parent: /scikit-learn
category: Python
logo: { src: /assets/logos/scikit-learn.svg }
created_at: 2026-12-12
updated: 2026-12-12
last_verified_with: "scikit-learn 1.10.0."
links:
  - title: GridSearchCV API
    url: https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GridSearchCV.html
  - title: Tuning guide
    url: https://scikit-learn.org/stable/modules/model_selection.html#grid-search
  - title: scikit-learn cheatsheet
    url: /scikit-learn
---

## Tuning with grid search
<!-- {: .-snippets} -->

### Run a grid search

<!-- {: .-snippet} -->

```python
from sklearn.datasets import load_iris
from sklearn.ensemble import (
    RandomForestClassifier,
)
from sklearn.model_selection import (
    GridSearchCV,
)

X, y = load_iris(return_X_y=True)

search = GridSearchCV(
    RandomForestClassifier(
        random_state=42),
    {"n_estimators": [50, 100],
     "max_depth": [None, 3]},
    cv=3,
)
search.fit(X, y)
```
<!-- {: data-highlight="GridSearchCV"} -->

**Tries every combination.** Each parameter set is scored under cross-validation on the training data. See [GridSearchCV](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GridSearchCV.html).

### Read the best result

<!-- {: .-snippet} -->

```python
search.best_params_
# {'max_depth': None, 'n_estimators': 50}

round(search.best_score_, 3)
# 0.967
```
<!-- {: data-highlight="best_params_"} -->

**Reports the winner.** `best_params_` holds the winning values; `best_score_` is its cross-validation score. See [GridSearchCV](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GridSearchCV.html).

### Score the best estimator

<!-- {: .-snippet} -->

```python
search.predict(X[:3])
# array([0, 0, 0])

search.score(X, y)
# 1.0
```
<!-- {: data-highlight="search.predict"} -->

**Predicts like a model.** The search object delegates to `best_estimator_`, refit on all training rows. See [GridSearchCV](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GridSearchCV.html).

### Tune a pipeline step

<!-- {: .-snippet} -->

```python
from sklearn.pipeline import (
    make_pipeline,
)
from sklearn.preprocessing import (
    StandardScaler,
)
from sklearn.linear_model import (
    LogisticRegression,
)

pipe_search = GridSearchCV(
    make_pipeline(
        StandardScaler(),
        LogisticRegression(),
    ),
    {"logisticregression__max_iter":
     [100, 1000]},
    cv=3,
)
pipe_search.fit(X, y)

pipe_search.best_params_
# {'logisticregression__max_iter': 100}
```
<!-- {: data-highlight="logisticregression__max_iter"} -->

**Prefixes the step name.** Pipeline parameters use `step__parameter` keys so the search can reach inside the pipeline. See [GridSearchCV](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GridSearchCV.html).

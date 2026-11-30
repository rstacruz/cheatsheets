---
title: How to run background tasks in FastAPI
link_title: FastAPI background tasks
subtitle: Work after the response
logo: { set: simple-icons, name: fastapi }
category: Python
layout: snippet
parent: /fastapi
description: 'Add work with `BackgroundTasks.add_task()` so FastAPI sends the response before the function finishes.'
created_at: 2026-12-01
updated: 2026-12-01
last_verified_with: "FastAPI 0.165.0."
links:
  - title: Background tasks tutorial
    url: https://fastapi.tiangolo.com/tutorial/background-tasks/
  - title: FastAPI cheatsheet
    url: /fastapi
---

## Background tasks
<!-- {: .-snippets} -->

### Queue a task
<!-- {: .-snippet} -->

```python
from fastapi import BackgroundTasks

@app.post("/jobs")
def queue(tasks: BackgroundTasks):
    tasks.add_task(send_email, "a@b.co")
    return {"queued": True}
```
<!-- {: data-highlight="add_task"} -->

**Runs after the response.** FastAPI calls each task once the reply is sent. See [Background tasks](https://fastapi.tiangolo.com/tutorial/background-tasks/).

### Use keyword arguments
<!-- {: .-snippet} -->

```python
tasks.add_task(send_email, "a@b.co",
               subject="Welcome")
```
<!-- {: data-highlight='subject="Welcome"'} -->

**Passes arguments through.** Extra keywords are forwarded to the task function. See [Background tasks](https://fastapi.tiangolo.com/tutorial/background-tasks/).

### Define an async task
<!-- {: .-snippet} -->

```python
async def send_email(
    address: str,
    subject: str = "Welcome",
):
    await mailer.send(address, subject)
```
<!-- {: data-highlight="async def send_email"} -->

**Supports coroutines.** Async tasks are awaited after the response. See [Background tasks](https://fastapi.tiangolo.com/tutorial/background-tasks/).

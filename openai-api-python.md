---
title: How to call the OpenAI API from Python
link_title: OpenAI API in Python
subtitle: Use the official SDK
logo: { set: icon-park-outline, name: code }
category: API
layout: snippet
parent: /openai-api
description: 'Run `from openai import OpenAI` and `client.responses.create(model="gpt-6.2-astra", input="Say hello")` to print generated text.'
last_verified_with: "openai Python 3.62.2."
created_at: 2026-12-02
updated: 2026-12-02
last_verified_at: 2026-12-02
fragments:
  - "OPENAI_API_KEY"
  - "pip install"
  - "OpenAI()"
  - "responses.create"
  - "output_text"
  - "stream=True"
  - ".delta"
  - "BaseModel"
  - "text_format"
  - "output_parsed"
  - "gpt-6.2-astra"
  - "print("
links:
  - title: Python SDK guide
    url: https://developers.openai.com/api/docs/libraries
  - title: Text generation
    url: https://developers.openai.com/api/docs/guides/text
  - title: OpenAI API cheatsheet
    url: ./openai-api
---

## Python requests
<!-- {: .-snippets} -->

### Install the SDK
<!-- {: .-snippet} -->

```bash
pip install openai==3.62.2
```
<!-- {: data-highlight="pip install openai"} -->

**Installs the official client.** Export `OPENAI_API_KEY` before running it. See [SDKs and CLI](https://developers.openai.com/api/docs/libraries).

### Generate text
<!-- {: .-snippet} -->

```python
from openai import OpenAI

client = OpenAI()
response = client.responses.create(
    model="gpt-6.2-astra", input="Say hello"
)
print(response.output_text)
```
<!-- {: data-highlight=".responses.create("} -->

**Creates one response.** `output_text` joins the model's text output. See [Text generation](https://developers.openai.com/api/docs/guides/text).

### Stream tokens
<!-- {: .-snippet} -->

```python
stream = client.responses.create(
    model="gpt-6.2-astra", input="Say hello",
    stream=True,
)
for event in stream:
    kind = event.type
    if kind == "response.output_text.delta":
        print(event.delta, end="")
```
<!-- {: data-highlight="response.output_text.delta"} -->

**Prints text as it arrives.** Other event types carry tool calls. See [Streaming responses](https://developers.openai.com/api/docs/guides/streaming-responses).

### Parse structured output
<!-- {: .-snippet} -->

```python
from pydantic import BaseModel

class Event(BaseModel):
    name: str
    date: str

response = client.responses.parse(
    model="gpt-6.2-astra",
    input="Alice and Bob meet on Friday.",
    text_format=Event,
)
print(response.output_parsed.name)
```
<!-- {: data-highlight=".parse("} -->

**Returns a typed object.** `text_format` constrains output to the schema. See [Structured outputs](https://developers.openai.com/api/docs/guides/structured-outputs).

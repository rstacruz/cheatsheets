---
title: OpenAI API
subtitle: Responses, models, and embeddings
logo: { set: icon-park-outline, name: command }
category: API
created_at: 2026-12-02
updated: 2026-12-02
last_verified_at: 2026-12-02
last_verified_with: "Responses API (gpt-6.2-astra), openai Python 3.62.2."
tier: t2
fragments:
  - "OPENAI_API_KEY"
  - "api.openai.com"
  - "v1/responses"
  - "gpt-6.2-astra"
  - "Bearer $OPENAI"
  - "output_text"
  - '"stream": true'
  - "previous_respo"
  - "v1/models"
  - "gpt-6-luna"
  - "v1/embeddings"
  - "embedding-3-sm"
  - "dimensions=256"
  - "responses.parse"
  - "RateLimitError"
  - "Retry-After"
keywords:
  - OpenAI API
  - Responses API
  - API key
  - Models
  - Embeddings
  - Python SDK
intro: |
  The OpenAI API generates text with the Responses API and vectors with the Embeddings API. This reference covers keys, requests, models, SDKs, and errors.
links:
  - title: API reference
    url: https://developers.openai.com/api/reference/overview
  - title: Text generation guide
    url: https://developers.openai.com/api/docs/guides/text
  - title: Python SDK
    url: https://github.com/openai/openai-python
  - title: API playground
    url: https://platform.openai.com/playground
---

## Get started

### Set your API key

```bash
export OPENAI_API_KEY="your_key_here"
```
<!-- {: data-highlight="OPENAI_API_KEY"} -->

SDKs read this variable automatically; prefer a project-scoped key. See [SDKs and CLI](https://developers.openai.com/api/docs/libraries).

### Install the SDK

```bash
pip install openai==3.62.2
```
<!-- {: data-highlight="pip install openai"} -->

The Python client is optional; curl needs no install. See [Python SDK](https://github.com/openai/openai-python).

### Make a request

#### curl

```bash
curl https://api.openai.com/v1/responses \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $OPENAI_API_KEY" \
  -d '{"model":"gpt-6.2-astra","input":"Say hello"}'
```
<!-- {: data-highlight="/v1/responses"} -->

#### Python

```python
from openai import OpenAI

client = OpenAI()
response = client.responses.create(
    model="gpt-6.2-astra", input="Say hello"
)
print(response.output_text)
```
<!-- {: data-highlight=".responses.create("} -->

`input` accepts a string or a list of input items; the SDK reads `OPENAI_API_KEY`. See [Create a model response](https://developers.openai.com/api/reference/resources/responses/methods/create).

### Read the output

#### curl

```bash
curl -sS https://api.openai.com/v1/responses \
  -H "Authorization: Bearer $OPENAI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"gpt-6.2-astra","input":"Say hello"}' \
  | jq -r '.output[].type'
```
<!-- {: data-highlight=".output[].type"} -->

#### Python

```python
for item in response.output:
    print(item.type)
```
<!-- {: data-highlight="response.output"} -->

`output_text` joins all text output; `output` can also hold tool calls and reasoning items. See [Text generation](https://developers.openai.com/api/docs/guides/text).

### Stream a response

#### curl

```bash
curl -N https://api.openai.com/v1/responses \
  -H "Authorization: Bearer $OPENAI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"gpt-6.2-astra",
       "input":"Say hello","stream":true}'
```
<!-- {: data-highlight="-N"} -->

#### Python

```python
stream = client.responses.create(
    model="gpt-6.2-astra", input="Say hello", stream=True
)
for event in stream:
    if event.type == "response.output_text.delta":
        print(event.delta, end="")
```
<!-- {: data-highlight="response.output_text.delta"} -->

Text arrives as typed events; `-N` disables curl buffering. See [Streaming responses](https://developers.openai.com/api/docs/guides/streaming-responses).

## Conversations and tools

### Continue a response

#### curl

```bash
curl https://api.openai.com/v1/responses \
  -H "Authorization: Bearer $OPENAI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"gpt-6.2-astra",
       "previous_response_id":"resp_123",
       "input":"Tell me another"}'
```
<!-- {: data-highlight='"previous_response_id"'} -->

#### Python

```python
first = client.responses.create(
    model="gpt-6.2-astra", input="Tell me a joke"
)
next_turn = client.responses.create(
    model="gpt-6.2-astra",
    previous_response_id=first.id,
    input="Tell me another",
)
```
<!-- {: data-highlight="previous_response_id"} -->

Chaining reuses the stored response as context. See [Conversation state](https://developers.openai.com/api/docs/guides/conversation-state).

### Pass history statelessly

#### curl

```bash
curl https://api.openai.com/v1/responses \
  -H "Authorization: Bearer $OPENAI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"gpt-6.2-astra",
       "store":false,
       "input":[{"role":"user","content":"Tell me a joke"},
                {"role":"assistant","content":"Knock, knock."},
                {"role":"user","content":"Tell me another"}]}'
```
<!-- {: data-highlight='"store":false'} -->

#### Python

```python
history = [{"role": "user", "content": "Tell me a joke"}]
first = client.responses.create(
    model="gpt-6.2-astra", input=history, store=False
)
history += first.output
history.append({"role": "user", "content": "Tell me another"})
second = client.responses.create(
    model="gpt-6.2-astra", input=history, store=False
)
```
<!-- {: data-highlight="history += first.output"} -->

Pass earlier messages as `input`; replay all output items for reasoning models. See [Conversation state](https://developers.openai.com/api/docs/guides/conversation-state).

### Define a function tool

#### curl

```bash
curl https://api.openai.com/v1/responses \
  -H "Authorization: Bearer $OPENAI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"gpt-6.2-astra",
       "input":"Weather in Paris?",
       "tools":[{"type":"function",
                 "name":"get_weather",
                 "description":"Get weather for a city.",
                 "parameters":{"type":"object",
                   "properties":{"city":{"type":"string"}},
                   "required":["city"],
                   "additionalProperties":false},
                 "strict":true}]}'
```
<!-- {: data-highlight='"type":"function"'} -->

#### Python

```python
tools = [{
    "type": "function",
    "name": "get_weather",
    "description": "Get weather for a city.",
    "parameters": {
        "type": "object",
        "properties": {"city": {"type": "string"}},
        "required": ["city"],
        "additionalProperties": False,
    },
    "strict": True,
}]
response = client.responses.create(
    model="gpt-6.2-astra", input="Weather in Paris?", tools=tools
)
```
<!-- {: data-highlight='"type": "function"'} -->

Tool calls arrive as `function_call` items in `output`. See [Function calling](https://developers.openai.com/api/docs/guides/function-calling).

### Parse structured output

#### curl

```bash
curl https://api.openai.com/v1/responses \
  -H "Authorization: Bearer $OPENAI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"gpt-6.2-astra",
       "input":"Alice and Bob meet on Friday.",
       "text":{"format":{"type":"json_schema",
               "name":"event",
               "schema":{"type":"object",
                 "properties":{"name":{"type":"string"},
                               "date":{"type":"string"}},
                 "required":["name","date"],
                 "additionalProperties":false},
               "strict":true}}}'
```
<!-- {: data-highlight='"type":"json_schema"'} -->

#### Python

```python
from pydantic import BaseModel

class Event(BaseModel):
    name: str
    date: str

response = client.responses.parse(
    model="gpt-6.2-astra",
    input=[
        {"role": "system", "content": "Extract the event."},
        {
            "role": "user",
            "content": "Alice and Bob meet on Friday.",
        },
    ],
    text_format=Event,
)
print(response.output_parsed)
```
<!-- {: data-highlight="text_format=Event"} -->

`output_parsed` is an `Event` instance. See [Structured outputs](https://developers.openai.com/api/docs/guides/structured-outputs).

## Models

### List models

#### curl

```bash
curl https://api.openai.com/v1/models \
  -H "Authorization: Bearer $OPENAI_API_KEY"
```
<!-- {: data-highlight="/v1/models"} -->

#### jq

```bash
curl -s https://api.openai.com/v1/models \
  -H "Authorization: Bearer $OPENAI_API_KEY" \
  | jq -r '.data[].id'
```
<!-- {: data-highlight=".data[].id"} -->

#### Python

```python
models = client.models.list()
print([model.id for model in models.data])
```
<!-- {: data-highlight=".models.list("} -->

The list response includes `id`, `owned_by`, and `shutdown_date`. See [List models](https://developers.openai.com/api/reference/resources/models/methods/list).

### Pick a model

| Model ID        | Best for                  |
| --------------- | ------------------------- |
| `gpt-6.2-astra` | Hard reasoning and coding |
| `gpt-6.2-sol`   | Everyday agents           |
| `gpt-6.1-terra` | Visual reasoning          |
| `gpt-6-luna`    | High-volume tasks         |
<!-- {: .-headers} -->

Pin production calls to a dated snapshot; aliases move with new releases. See [Models](https://developers.openai.com/api/docs/models).

### Retrieve a model

#### curl

```bash
curl https://api.openai.com/v1/models/gpt-6.2-astra \
  -H "Authorization: Bearer $OPENAI_API_KEY"
```
<!-- {: data-highlight="gpt-6.2-astra"} -->

#### Python

```python
model = client.models.retrieve("gpt-6.2-astra")
print(model.shutdown_date)
```
<!-- {: data-highlight=".models.retrieve("} -->

A non-null `shutdown_date` announces retirement. See [Retrieve a model](https://developers.openai.com/api/reference/resources/models/methods/retrieve).

## Embeddings

### Create an embedding

#### curl

```bash
curl https://api.openai.com/v1/embeddings \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $OPENAI_API_KEY" \
  -d '{"model":"text-embedding-3-small","input":"Hello"}'
```
<!-- {: data-highlight="/v1/embeddings"} -->

#### Python

```python
from openai import OpenAI

client = OpenAI()
response = client.embeddings.create(
    model="text-embedding-3-small",
    input="Hello",
)
print(response.data[0].embedding)
```
<!-- {: data-highlight=".embeddings.create("} -->

The vector is in `data[0].embedding`. See [Embeddings guide](https://developers.openai.com/api/docs/guides/embeddings).

### Reduce dimensions

#### curl

```bash
curl https://api.openai.com/v1/embeddings \
  -H "Authorization: Bearer $OPENAI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"text-embedding-3-small",
       "input":"Hello","dimensions":256}'
```
<!-- {: data-highlight='"dimensions":256'} -->

#### Python

```python
response = client.embeddings.create(
    model="text-embedding-3-small",
    input="Hello",
    dimensions=256,
)
vector = response.data[0].embedding
```
<!-- {: data-highlight="dimensions=256"} -->

Shorter vectors cut storage and search cost. See [Create embeddings](https://developers.openai.com/api/reference/resources/embeddings/methods/create).

### Embed a batch

#### curl

```bash
curl https://api.openai.com/v1/embeddings \
  -H "Authorization: Bearer $OPENAI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"text-embedding-3-small",
       "input":["first","second"]}'
```
<!-- {: data-highlight='"input":["first","second"]'} -->

#### Python

```python
response = client.embeddings.create(
    model="text-embedding-3-small",
    input=["first", "second"],
)
vectors = [item.embedding for item in response.data]
```
<!-- {: data-highlight='input=["first", "second"]'} -->

Each result carries an `index` matching its input. See [Embeddings guide](https://developers.openai.com/api/docs/guides/embeddings).

## Errors and limits

### Inspect an error

```json
{
  "error": {
    "code": "invalid_api_key",
    "param": null,
    "type": "invalid_request_error"
  }
}
```
<!-- {: data-highlight="invalid_api_key"} -->

Filtered from a real 401 response; `error.message` holds the detail. See [Error codes](https://developers.openai.com/api/docs/guides/error-codes).

### Catch exceptions

```python
import openai

try:
    response = client.responses.create(
        model="gpt-6.2-astra", input="Say hello"
    )
except openai.APIConnectionError as e:
    print("Connection failed:", e)
except openai.RateLimitError as e:
    print("Rate limited:", e.code, e.message)
except openai.APIStatusError as e:
    print(e.status_code, e.code, e.message)
```
<!-- {: data-highlight=".RateLimitError"} -->

Inspect `code` to distinguish throttling from billing errors. See [Error codes](https://developers.openai.com/api/docs/guides/error-codes).

### Check status codes

| Status | Meaning                  |
| ------ | ------------------------ |
| `400`  | Bad request              |
| `401`  | Invalid API key          |
| `403`  | Region or access blocked |
| `404`  | Unknown resource         |
| `429`  | Rate or spend limit      |
| `500`  | Server error             |
| `503`  | Model overloaded         |
<!-- {: .-headers} -->

Follow `Retry-After` on 429 and 503; spend-limit errors need a higher limit. See [Rate limits](https://developers.openai.com/api/docs/guides/rate-limits).

## Also see

- [OpenAI Codex cheatsheet](./codex)
- [OpenAI Codex headless tasks](./codex-headless-tasks)

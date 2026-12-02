---
title: How to handle OpenAI API errors
link_title: Handle OpenAI API errors
subtitle: Inspect and retry failures
logo: { set: icon-park-outline, name: bug }
category: API
layout: snippet
parent: /openai-api
description: 'Catch `openai.RateLimitError`, `openai.APIConnectionError`, and `openai.APIStatusError` to handle 429s, network failures, and API errors.'
last_verified_with: "openai Python 3.62.2, Responses API."
created_at: 2026-12-02
updated: 2026-12-02
last_verified_at: 2026-12-02
fragments:
  - "invalid_api_key"
  - "invalid_request"
  - "error"
  - "error.message"
  - ".RateLimitError"
  - "APIConnectionE"
  - "APIStatusError"
  - "429"
  - "503"
  - "Retry-After"
  - "e.code"
  - "e.status_code"
links:
  - title: Error codes
    url: https://developers.openai.com/api/docs/guides/error-codes
  - title: Rate limits
    url: https://developers.openai.com/api/docs/guides/rate-limits
  - title: OpenAI API cheatsheet
    url: ./openai-api
---

## API errors
<!-- {: .-snippets} -->

### Catch exceptions
<!-- {: .-snippet} -->

```python
import openai
from openai import OpenAI

client = OpenAI()

try:
    response = client.responses.create(
        model="gpt-6.2-astra", input="Hi"
    )
except openai.APIConnectionError as e:
    print("Connection failed:", e)
except openai.RateLimitError as e:
    print("Rate limited:", e.code, e.message)
except openai.APIStatusError as e:
    print(e.status_code, e.code, e.message)
```
<!-- {: data-highlight=".RateLimitError"} -->

**Handles each failure class.** Check `e.code` to separate quota from rate limits. See [Error codes](https://developers.openai.com/api/docs/guides/error-codes).

### Inspect a 401 response
<!-- {: .-snippet} -->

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

**Shows the error fields.** Filtered from a live 401; `error.message` carries the detail. See [Error codes](https://developers.openai.com/api/docs/guides/error-codes).

### Status codes
<!-- {: .-snippet} -->

```text
400  Bad request
401  Invalid API key
403  Region or access blocked
404  Unknown resource
429  Rate or spend limit
500  Server error
503  Model overloaded
```

**Separates retryable failures.** Follow `Retry-After` on retryable 429 and 503; spend limits need a higher limit. See [Rate limits](https://developers.openai.com/api/docs/guides/rate-limits).

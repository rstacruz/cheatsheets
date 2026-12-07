---
title: How to render streamed OpenUI Lang output
link_title: Render streamed OpenUI output
subtitle: Display generated UI progressively
category: Agents
layout: snippet
parent: /openui
description: 'Pass accumulated OpenUI Lang text to `<Renderer library={library} response={text} isStreaming />` to show components as model tokens arrive.'
last_verified_with: "@openuidev/react-lang 1.2.1, @openuidev/lang-core 1.2.1."
created_at: 2026-12-07
updated: 2026-12-07
last_verified_at: 2026-12-07
fragments:
  - "<Renderer"
  - "library="
  - "response="
  - "isStreaming"
  - "onAction"
  - "onError"
  - "toolProvider"
  - "createStreaming"
  - "sp.set("
  - "root ="
  - "initialState"
  - "toJSONSchema()"
links:
  - title: OpenUI cheatsheet
    url: /openui
  - title: The renderer
    url: https://www.openui.com/docs/openui-lang/renderer
  - title: lang-core README
    url: https://github.com/thesysdev/openui/blob/main/packages/lang-core/README.md
---

## Rendering

<!-- {: .-snippets} -->

### Render a response

<!-- {: .-snippet} -->

```tsx
<Renderer
  library={library}
  response={text}
  isStreaming={streaming}
/>
```
<!-- {: data-highlight="<Renderer"} -->

**Renders as tokens arrive.** Keep `isStreaming` true until the stream closes; errors are held back until then. See [The renderer](https://www.openui.com/docs/openui-lang/renderer#basic-usage).

### Accumulate chunks

<!-- {: .-snippet} -->

```tsx
for await (const chunk of responseStream) {
  setText((prev) => prev + chunk)
}
```
<!-- {: data-highlight="setText("} -->

**Passes all text so far.** The renderer reparses accumulated text; token deltas alone are not enough. See [Render the UI](https://www.openui.com/docs/getting-started#4-render-the-ui).

### Parse progressively

<!-- {: .-snippet} -->

```ts
import {
  createStreamingParser,
} from "@openuidev/lang-core"

const sp = createStreamingParser(schema, "Stack")
sp.set("root = Stack([title])\n")
const source = "root = Stack([title])\n" +
  'title = TextContent("Hi")\n'
const result = sp.set(source, true)
```
<!-- {: data-highlight="sp.set("} -->

**Parses partial programs.** `set` takes the full text so far; `true` marks the stream complete and resolves forward references. See [Streaming parser](https://github.com/thesysdev/openui/blob/main/packages/lang-core/README.md#streaming-parser).

### Handle actions

<!-- {: .-snippet} -->

```tsx
<Renderer
  library={library}
  response={text}
  onAction={(event) => {
    if (event.type === "continue_conversation") {
      sendMessage(event.humanFriendlyMessage)
    }
  }}
/>
```
<!-- {: data-highlight="onAction"} -->

**Receives click events.** `@ToAssistant` and `@OpenUrl` reach this handler; custom actions arrive under their own `type`. See [onAction](https://www.openui.com/docs/openui-lang/actions#onaction-on-the-renderer).

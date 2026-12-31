---
title: OpenUI
subtitle: Generative UI framework
logo: { set: icon-park-outline, name: magic }
description: One-page reference to OpenUI Lang, component libraries, generated prompts, streaming renderers, and the CLI.
category: Agents
created_at: 2026-12-07
updated: 2027-01-01
last_verified_at: 2027-01-01
last_verified_with: "OpenUI Lang 1.0, @openuidev/lang-core 1.4.3, @openuidev/react-lang 1.4.3, @openuidev/cli 0.6.7, @openuidev/a2ui 0.5.0."
tier: t1
intro: |
  OpenUI turns model output into native UI: models write a compact language that your renderer maps to components from your own library.
links:
  - title: OpenUI documentation
    url: https://www.openui.com/docs
  - title: OpenUI Lang specification
    url: https://www.openui.com/docs/openui-lang/specification
  - title: GitHub repository
    url: https://github.com/thesysdev/openui
fragments:
  - "@openuidev/cli"
  - "create --name"
  - "generate src/"
  - "--spec"
  - "--out"
  - 'root = Stack('
  - '= TextContent('
  - '$rows = 3'
  - "@Count("
  - "@Filter("
  - "Action(["
  - "@ToAssistant("
  - "isStreaming"
  - "onAction"
  - "toJSONSchema()"
  - "createLibrary("
  - "createSurface"
  - "updateComponents"
---

## Quick start

### Scaffold an app

```bash
npx @openuidev/cli@latest create --name my-app
```
<!-- {: data-highlight="create"} -->

The CLI prompts for a backend framework, installs dependencies, and can start the dev server.

See: [Getting started](https://www.openui.com/docs/getting-started)

### Define a library

```tsx
import { createLibrary } from "@openuidev/react-lang"
import { Stack, TextContent } from "./components"

export const library = createLibrary({
  root: "Stack",
  components: [Stack, TextContent],
})
```
<!-- {: data-highlight="createLibrary("} -->

`root` names the entry component the model must emit first.

See: [Defining components](https://www.openui.com/docs/openui-lang/defining-components)

### Generate the spec

```bash
npx @openuidev/cli@latest generate src/lib/openui.ts \
  --spec --out src/lib/openui.spec.json
```
<!-- {: data-highlight="--spec"} -->

Regenerate the spec whenever the library changes.

See: [System prompts](https://www.openui.com/docs/openui-lang/system-prompts)

### Call a model

```ts
import OpenAI from "openai"
import { generateSystemPrompt } from "@openuidev/lang-core"
import spec from "./lib/openui.spec.json"

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
const prompt = generateSystemPrompt({ library: spec })

const stream = await client.chat.completions.create({
  model: "gpt-5.4-mini",
  stream: true,
  messages: [
    { role: "system", content: prompt },
    { role: "user", content: "Show open tickets" },
  ],
})
```
<!-- {: data-highlight="generateSystemPrompt("} -->

Keep the API key on the server; never expose it to browser code.

See: [End-to-end integration](https://www.openui.com/docs/getting-started#end-to-end-integration)

### Render the stream
![The renderer turns Lang statements into one app surface with a header, stat cards, a bar chart, and an Ask button](/assets/illustrations/openui-rendered-ui.svg "Lang statements become the rendered app surface.")
<!-- {: .-figure } -->

```tsx
import { Renderer } from "@openuidev/react-lang"

<Renderer
  library={library}
  response={text}
  isStreaming={streaming}
  onAction={(event) => console.log(event.type)}
/>
```
<!-- {: data-highlight="<Renderer"} -->

The renderer shows each statement as its line arrives.

See: [The renderer](https://www.openui.com/docs/openui-lang/renderer)

## OpenUI Lang

### Statements

```text
root = Stack([header])
header = TextContent("Orders")
$rows = 3
```
<!-- {: data-highlight="root ="} -->

One `identifier = Expression` per line. `root` is the entry; positional arguments follow the component's Zod key order, and forward references are allowed. The last definition of a name wins.

See: [Specification](https://www.openui.com/docs/openui-lang/specification)

### Expressions

```text
numbers = [1, 2, 3]
total = @Sum(numbers)
label = total > 2 ? "many" : "few"
flag = true && !false
```

Strings, numbers, booleans, `null`, arrays, objects, references, member access, ternary, and arithmetic/comparison/logical operators are all valid expressions.

See: [v0.5 specification](https://www.openui.com/docs/openui-lang/specification/v0.5)

### Reactive variables
![Selecting 30 days instead of 7 days rewrites the heading and the chart along with the control](/assets/illustrations/openui-reactive-state.svg "One variable rewrites the whole view.")
<!-- {: .-figure } -->

```text
$days = "7"
items = [SelectItem("7", "7 days"), SelectItem("30", "30 days")]
filter = Select("days", items, null, null, $days)
label = TextContent("Last " + $days + " days")
```
<!-- {: data-highlight="$days"} -->

Passing `$days` to `Select`'s `value` slot keeps input and variable in sync; every expression that reads it re-evaluates.

See: [Reactive state](https://www.openui.com/docs/openui-lang/reactive-state)

### Queries and mutations

```text
tickets = Query("list_tickets", { status: "open" }, { rows: [] }, 30)
create = Mutation("create_ticket", { title: $title })
save = Button("Save", Action([@Run(create), @Run(tickets)]))
```
<!-- {: data-highlight="Query(; Mutation("} -->

`Query` runs on load and refetches with `$variables`; `Mutation` runs only from `@Run`. A failed mutation stops later actions.

See: [v0.5 specification](https://www.openui.com/docs/openui-lang/specification/v0.5#query-and-mutation)

### Functions

```text
open = @Filter(tickets.rows, "status", "==", "open")
count = TextContent("" + @Count(open))
```

Built-ins such as `@Count`, `@Filter`, `@Sort`, and `@Sum` compute values from data. The `@` is required, and libraries can add custom `@Name` functions with `defineFunction`.

See: [Functions](https://www.openui.com/docs/openui-lang/functions)

### Actions

```text
ask = Button("Tell me more", @ToAssistant("Explain this"))
docs = Button("Docs", @OpenUrl("https://example.com"))
save = Button("Save", Action([@Run(create), @Reset($title)]))
```
<!-- {: data-highlight="@ToAssistant(; Action(["} -->

Actions run on click. `@Set`, `@Reset`, and `@Run` run in the renderer; `@ToAssistant`, `@OpenUrl`, and custom actions reach `onAction` as events.

See: [Actions](https://www.openui.com/docs/openui-lang/actions)

## Components

### Define a component

```tsx
import { defineComponent } from "@openuidev/react-lang"
import { z } from "zod/v4"

const Stat = defineComponent({
  name: "Stat",
  description: "Displays a metric label and value.",
  props: z.object({ label: z.string(), value: z.string() }),
  component: ({ props }) => <StatView {...props} />,
})
```
<!-- {: data-highlight="defineComponent("} -->

`name`, `description`, `props`, and `component` are required; Zod key order sets positional argument order.

See: [Defining components](https://www.openui.com/docs/openui-lang/defining-components#core-api)

### Nest children

```tsx
const Row = defineComponent({
  name: "Row",
  description: "A row of stats",
  props: z.object({ items: z.array(Stat.ref) }),
  component: ({ props, renderNode }) => (
    <div>{renderNode(props.items)}</div>
  ),
})
```
<!-- {: data-highlight="Stat.ref; renderNode("} -->

`.ref` composes schemas; `renderNode` renders nested elements.

See: [Nesting pattern](https://www.openui.com/docs/openui-lang/defining-components#nesting-pattern-with-ref)

### Action props

```tsx
import { action, useTriggerAction } from "@openuidev/react-lang"

const Btn = defineComponent({
  name: "Btn",
  description: "A clickable button",
  props: z.object({
    label: z.string(),
    onClick: action().optional(),
  }),
  component: ({ props }) => {
    const trigger = useTriggerAction()
    return (
      <button
        onClick={() => trigger(props.label, undefined, props.onClick)}
      >
        {props.label}
      </button>
    )
  },
})
```
<!-- {: data-highlight="action()"} -->

`action()` marks an action slot in the generated prompt; `useTriggerAction()` dispatches it on click.

See: [Action props](https://www.openui.com/docs/openui-lang/defining-components#action-props)

### Extend a library

```tsx
import { openuiChatLibrary } from "@openuidev/react-ui"

export const shop = openuiChatLibrary.extend({
  components: {
    add: [{ component: ProductCard, slots: ["Card.children"] }],
    override: [CodeBlock],
    remove: ["RadarChart"],
  },
  actions: { add: [addToCart] },
})
```
<!-- {: data-highlight=".extend("} -->

Create the derived library once at module scope so the renderer does not restart parsing.

See: [Extending a library](https://www.openui.com/docs/openui-lang/defining-components#extending-a-library)

### Packages

| Package | Use |
| --- | --- |
| `@openuidev/lang-core` | Parser and prompts, no UI framework |
| `@openuidev/react-lang` | React libraries and `Renderer` |
| `@openuidev/react-ui` | Prebuilt chat and component libraries |
| --- | --- |
| `@openuidev/vue-lang` | Vue 3 bindings |
| `@openuidev/svelte-lang` | Svelte 5 bindings |
| `@openuidev/angular-lang` | Angular bindings |
| `@openuidev/react-email` | Generated email components |
| `@openuidev/a2ui` | A2UI v1.0 protocol client |
| `@openuidev/cli` | Scaffold, prompt, and deploy |
<!-- {: .-headers} -->

Vue, Svelte, and Angular 1.3 support custom functions and actions.

See: [API reference](https://www.openui.com/docs/api-reference)

## Prompts

### CLI outputs

```bash
npx @openuidev/cli@latest generate ./src/library.ts \
  --out system-prompt.txt
```
<!-- {: data-highlight="--out"} -->

Writes the prompt to `system-prompt.txt` and the library spec to `system-prompt.spec.json`. Use the spec with `generateSystemPrompt`; the prebuilt prompt suits static integrations.

See: [CLI prompt generation](https://www.openui.com/docs/openui-lang/system-prompts#1-cli-recommended-for-most-setups)

### Backend prompt

```ts
import { generateSystemPrompt } from "@openuidev/lang-core"
import spec from "./generated/system-prompt.spec.json"

const prompt = generateSystemPrompt({
  library: spec,
  promptOptions: { preamble: "You build dashboards." },
})
```
<!-- {: data-highlight="promptOptions"} -->

Build the prompt per request when tools or per-request rules vary.

See: [Backend integration](https://www.openui.com/docs/openui-lang/system-prompts#2-generatesystemprompt-recommended-backend-integration)

### Prompt options

| Option | Enables | Default |
| --- | --- | --- |
| `toolCalls` | `Query()`, `Mutation()`, `@Run` | true with tools |
| `bindings` | `$variables`, `@Set`, `@Reset` | true with toolCalls |
| `editMode` | Patch-only responses | false |
| `inlineMode` | Text plus fenced code | false |
| `builtinFunctions` | `@Count`, `@Filter`, and the rest | true with toolCalls or bindings |
<!-- {: .-headers} -->

Gateway accepts every `promptOptions` flag, including tools, `editMode`, and `inlineMode`.

See: [Prompt flags](https://www.openui.com/docs/openui-lang/system-prompts#2-generatesystemprompt-recommended-backend-integration)

### Gateway prompt

```ts
const prompt = generateSystemPrompt({
  library: spec,
  promptOptions: { tools: myToolSpecs },
})
```
<!-- {: data-highlight="tools: myToolSpecs"} -->

Gateway reads the library from the prompt and repairs invalid Lang as it streams; `cloud: true` is deprecated.

See: [Gateway and Autofix](https://www.openui.com/docs/openui-lang/system-prompts#gateway-and-autofix)

## Streaming

### Renderer props

| Prop | Use |
| --- | --- |
| `response` | Lang text or a stored message |
| `library` | A `createLibrary(...)` result |
| `isStreaming` | Hold back errors while tokens arrive |
| `onAction` | Handle click events |
| `onError` | Receive parser, tool, and runtime errors |
| `toolProvider` | Tool map or MCP client |
| `initialState` | Hydrate saved form state |
<!-- {: .-headers} -->

Without `onError`, errors go to `console.error`.

See: [Renderer props](https://www.openui.com/docs/openui-lang/renderer#props)

### Streaming parser

```ts
import { createStreamingParser } from "@openuidev/lang-core"

const sp = createStreamingParser(schema, "Stack")
sp.set("root = Stack([header])\n")
const result = sp.set(
  'root = Stack([header])\nheader = TextContent("Hi")\n',
  true
)
```
<!-- {: data-highlight="sp.set("} -->

`set` takes all text so far; `true` marks the stream complete and resolves forward references.

See: [lang-core README](https://github.com/thesysdev/openui/blob/main/packages/lang-core/README.md#streaming-parser)

### Errors

```tsx
<Renderer
  library={library}
  response={text}
  onError={(errors) => {
    if (!errors.length) return
    sendToLLM(`Fix these errors:\n${JSON.stringify(errors)}`)
  }}
/>
```
<!-- {: data-highlight="onError"} -->

`onError` receives codes such as `unknown-component`, `type-mismatch`, and `runtime-error`; skip warnings such as the `no-root` fallback when reprompting.

See: [Error handling](https://www.openui.com/docs/openui-lang/renderer#error-handling)

### Tool providers

```tsx
<Renderer
  library={library}
  response={text}
  toolProvider={{
    list_tickets: () => fetch("/api/tickets").then((r) => r.json()),
  }}
/>
```
<!-- {: data-highlight="toolProvider"} -->

Pass one async function per tool, or a configured MCP client, to serve `Query()` and `Mutation()`.

See: [Connecting tools](https://www.openui.com/docs/openui-lang/renderer#connecting-tools)

### Stored messages

```ts
import { buildMessage, parseMessage } from "@openuidev/lang-core"

const raw = buildMessage({
  content: source,
  context: { note: "rush" },
  end: true,
})
parseMessage(raw).context
// { note: "rush" }
```
<!-- {: data-highlight="buildMessage("} -->

Stored text carries `]]>openui:content`, `context`, and `end` markers; the model never writes them.

See: [Message protocol](https://www.openui.com/docs/openui-lang/message-protocol)

## A2UI

### Create a client

```ts
import { createA2UIClient } from "@openuidev/a2ui"

const client = createA2UIClient({
  schema: library.toJSONSchema(),
  rootName: library.root,
  onMessage: (message, metadata) => send({ message, metadata }),
})
```
<!-- {: data-highlight="createA2UIClient("} -->

The client owns protocol state; your app carries messages over SSE, WebSocket, or another transport.

See: [A2UI API](https://www.openui.com/docs/api-reference/a2ui#create-a-client)

### Create a surface

```ts
await client.process({
  version: "v1.0",
  createSurface: {
    surfaceId: "main",
    catalogId: "com.example:openui",
    sendDataModel: true,
  },
})
```
<!-- {: data-highlight="createSurface"} -->

`catalogId` is a capability check; the schema and renderer must describe the same components.

See: [Protocol flow](https://www.openui.com/docs/api-reference/a2ui#protocol-flow)

### Patch components

```ts
await client.process({
  version: "v1.0",
  updateComponents: {
    surfaceId: "main",
    components: [
      "root = Stack([status])",
      'status = TextContent("Saved")',
    ],
  },
})
```
<!-- {: data-highlight="updateComponents"} -->

Entries are OpenUI Lang statements merged by ID: a new ID adds, the same ID replaces, and `id = null` removes.

See: [Component updates](https://www.openui.com/docs/api-reference/a2ui#component-updates)

### Data model

```ts
await client.process({
  version: "v1.0",
  updateDataModel: {
    surfaceId: "main",
    path: "/user/name",
    value: "Bob",
  },
})
```
<!-- {: data-highlight="updateDataModel"} -->

`updateDataModel` applies a JSON Pointer patch; `{ user: { name: "Bob" } }` is readable in Lang as `$user.name`.

See: [Data-model updates](https://www.openui.com/docs/api-reference/a2ui#data-model-updates)

## CLI

### Create options

| Flag | Use |
| --- | --- |
| `-n, --name <name>` | Project name |
| `--backend-framework <name>` | langgraph, vercel-ai-sdk, vercel-eve |
| `-e, --example <name>` | Start from an example |
| `--no-interactive` | Use defaults, never prompt |
| `--no-install` | Skip dependency install |
| `-i, --immediate` | Start the dev server |
| `--no-skill` | Skip the AGENTS.md skill |
<!-- {: .-headers} -->

`--example` and `--backend-framework` cannot be combined.

See: [CLI reference](https://www.openui.com/docs/api-reference/cli#create)

### Generate and deploy

```bash
# write a Gateway key to .env
npx @openuidev/cli@latest generate-api-key
```
<!-- {: data-highlight="generate-api-key"} -->

```bash
# deploy the project to Vercel
npx @openuidev/cli@latest deploy --yes
```
<!-- {: data-highlight="deploy --yes"} -->

Run `generate-api-key` inside the project; `deploy` links unlinked projects first.

See: [CLI reference](https://www.openui.com/docs/api-reference/cli)

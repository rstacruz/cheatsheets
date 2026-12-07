---
title: How to use A2UI with OpenUI Lang
link_title: Use A2UI with OpenUI
subtitle: Drive an A2UI surface
category: Agents
layout: snippet
parent: /openui
description: 'Use `createA2UIClient({ schema, rootName, onMessage })` and `updateComponents` Lang statements to drive an A2UI v1.0 surface.'
last_verified_with: "@openuidev/a2ui 0.5.0, OpenUI Lang 1.0."
created_at: 2026-12-07
updated: 2026-12-07
last_verified_at: 2026-12-07
fragments:
  - "@openuidev/a2ui"
  - "npm install"
  - "createA2UIClient"
  - "createSurface"
  - "updateComponents"
  - "updateDataModel"
  - "surfaceId"
  - "catalogId"
  - "sendDataModel"
  - "rootName"
  - "toJSONSchema()"
  - "onMessage"
links:
  - title: OpenUI cheatsheet
    url: /openui
  - title: A2UI API reference
    url: https://www.openui.com/docs/api-reference/a2ui
  - title: A2UI protocol
    url: https://github.com/a2ui-project/a2ui/blob/main/specification/v1_0/docs/a2ui_protocol.md
---

## A2UI

<!-- {: .-snippets} -->

### Install

<!-- {: .-snippet} -->

```bash
npm install @openuidev/a2ui zod
```

**Installs the protocol client.** Add `@openuidev/react-lang` when a React renderer will display the surface. See [A2UI API](https://www.openui.com/docs/api-reference/a2ui#installation).

### Create a client

<!-- {: .-snippet} -->

```ts
import {
  createA2UIClient,
} from "@openuidev/a2ui"

const client = createA2UIClient({
  schema: library.toJSONSchema(),
  rootName: library.root,
  onMessage: (message, metadata) =>
    send({ message, metadata }),
})
```
<!-- {: data-highlight="createA2UIClient("} -->

**Owns protocol state.** Your app carries messages over SSE, WebSocket, or another transport; the client does not. See [Create a client](https://www.openui.com/docs/api-reference/a2ui#create-a-client).

### Create a surface

<!-- {: .-snippet} -->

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

**Allocates a surface.** `catalogId` is a capability check; the schema and the rendered library must describe the same components. See [Protocol flow](https://www.openui.com/docs/api-reference/a2ui#protocol-flow).

### Patch components

<!-- {: .-snippet} -->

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

**Merges Lang statements by ID.** A repeated ID replaces its statement; `id = null` removes it. See [Component updates](https://www.openui.com/docs/api-reference/a2ui#component-updates).

### Update the data model

<!-- {: .-snippet} -->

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

**Applies a JSON Pointer patch.** `{ user: { name: "Bob" } }` is available to Lang as `$user.name`. See [Data-model updates](https://www.openui.com/docs/api-reference/a2ui#data-model-updates).

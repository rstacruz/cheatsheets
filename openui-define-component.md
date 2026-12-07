---
title: How to define an OpenUI component
link_title: Define an OpenUI component
subtitle: Register components for the model
category: Agents
layout: snippet
parent: /openui
description: 'Use `defineComponent({ name, props, description, component })` and `createLibrary({ root, components })` to register components a model may generate.'
last_verified_with: "@openuidev/react-lang 1.2.1, zod 4."
created_at: 2026-12-07
updated: 2026-12-07
last_verified_at: 2026-12-07
fragments:
  - "defineComponent("
  - "createLibrary("
  - "z.object("
  - "description:"
  - "props:"
  - ".ref"
  - "renderNode("
  - "root:"
  - "action()"
  - "useTriggerAction"
  - "StatView"
  - "zod/v4"
links:
  - title: OpenUI cheatsheet
    url: /openui
  - title: Defining components
    url: https://www.openui.com/docs/openui-lang/defining-components
  - title: Action props
    url: https://www.openui.com/docs/openui-lang/defining-components#action-props
---

## Components

<!-- {: .-snippets} -->

### Register a component

<!-- {: .-snippet} -->

```tsx
import {
  action,
  createLibrary,
  defineComponent,
  useTriggerAction,
} from "@openuidev/react-lang"
import { z } from "zod/v4"

const Stat = defineComponent({
  name: "Stat",
  description: "Displays a metric value.",
  props: z.object({
    label: z.string(),
    value: z.string(),
  }),
  component: ({ props }) => (
    <StatView {...props} />
  ),
})
```
<!-- {: data-highlight="defineComponent("} -->

**Registers a model-visible component.** `name`, `description`, `props`, and `component` are required; Zod key order sets positional argument order. See [Defining components](https://www.openui.com/docs/openui-lang/defining-components#core-api).

### Set the root

<!-- {: .-snippet} -->

```tsx
export const library = createLibrary({
  root: "Stack",
  components: [Stack, Stat],
})
```
<!-- {: data-highlight="createLibrary("} -->

**Names the entry component.** The generated prompt tells the model to start with `root = Stack(...)`. See [The root field](https://www.openui.com/docs/openui-lang/defining-components#the-root-field).

### Nest children

<!-- {: .-snippet} -->

```tsx
const Row = defineComponent({
  name: "Row",
  description: "A row of stats",
  props: z.object({
    items: z.array(Stat.ref),
  }),
  component: ({ props, renderNode }) => (
    <div>{renderNode(props.items)}</div>
  ),
})
```
<!-- {: data-highlight="Stat.ref; renderNode("} -->

**Composes component schemas.** `.ref` allows a child in a prop; `renderNode` renders the nested elements. See [Nesting pattern](https://www.openui.com/docs/openui-lang/defining-components#nesting-pattern-with-ref).

### Add an action prop

<!-- {: .-snippet} -->

```tsx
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
        onClick={() =>
          trigger(
            props.label,
            undefined,
            props.onClick
          )
        }
      >
        {props.label}
      </button>
    )
  },
})
```
<!-- {: data-highlight="action()"} -->

**Dispatches click actions.** `action()` marks an action slot in the prompt; `useTriggerAction()` runs the planned steps. See [Action props](https://www.openui.com/docs/openui-lang/defining-components#action-props).

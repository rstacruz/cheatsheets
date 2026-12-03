---
title: Linaria
subtitle: Zero-runtime CSS in JS
logo: { set: icon-park-outline, name: paint }
category: CSS
created_at: 2026-12-03
updated: 2026-12-04
last_verified_at: 2026-12-04
last_verified_with: "Linaria 8.4.0, WyW-in-JS 2.7.2."
tier: t2
fragments:
  - "css`...`"
  - "styled.div`...`"
  - "@linaria/core"
  - "@linaria/react"
  - "@wyw-in-js/vite"
  - "wyw({"
  - ":global() {"
  - "@keyframes"
  - "var(--color)"
  - "displayName"
  - "styled(Button)"
  - "cx(...)"
  - "@linaria/atomic"
  - "collect()"
  - "eval.strategy"
  - "props.color"
keywords: [linaria, "zero-runtime css-in-js", "@linaria/core", "@linaria/react", "wyw-in-js"]
intro: |
  [Linaria](https://linaria.dev/) is a zero-runtime CSS-in-JS library that extracts styles to CSS files at build time.
links:
  - title: Linaria documentation
    url: https://linaria.dev/
  - title: GitHub repository
    url: https://github.com/callstack/linaria
  - title: WyW-in-JS documentation
    url: https://wyw-in-js.dev/
---

## Get started

### Install

#### Runtime

```bash
pnpm add @linaria/core @linaria/react
```

#### Vite plugin

```bash
pnpm add -D @wyw-in-js/vite
```

`@linaria/core` provides the `css` tag. `@linaria/react` adds `styled`; the bundler plugin extracts the CSS. Linaria 8 requires Node 22.12 or newer.

See: [Installation](https://github.com/callstack/linaria#installation)

### Configure Vite

#### vite.config.js

```js
import { defineConfig } from 'vite'
import wyw from '@wyw-in-js/vite'

export default defineConfig({
  plugins: [wyw()],
})
```
<!-- {: data-highlight="wyw()"} -->

The plugin transforms every module it matches and hands the extracted CSS to Vite as a normal stylesheet.

See: [Vite setup](https://wyw-in-js.dev/bundlers/vite)

### Configure Next.js

#### Install

```bash
pnpm add -D @wyw-in-js/nextjs
```

#### next.config.mjs

```js
import { withWyw } from '@wyw-in-js/nextjs'

export default withWyw({
  reactStrictMode: true,
})
```
<!-- {: data-highlight="withWyw("} -->

The adapter registers the loader for both webpack and Turbopack builds. It writes `*.wyw-in-js.module.css` beside each module, so add those to `.gitignore`.

See: [Next.js setup](https://wyw-in-js.dev/bundlers/nextjs)

### Write a class

```jsx
import { css } from '@linaria/core'

const title = css`
  font-size: 24px;
  color: rebeccapurple;
`

export function Heading({ children }) {
  return <h1 className={title}>{children}</h1>
}
```
<!-- {: data-highlight="css`"} -->

The tag returns a generated class name, and the rule ships in the built CSS.

See: [css tag](https://github.com/callstack/linaria/blob/master/docs/API.md#css)

### Create a component

```jsx
import { styled } from '@linaria/react'

const Title = styled.h1`
  font-size: 24px;
  font-weight: bold;
`

<Title>Hello</Title>
```
<!-- {: data-highlight="styled.h1"} -->

`styled` wraps an element or component and applies the generated class to it.

See: [styled tag](https://github.com/callstack/linaria/blob/master/docs/API.md#styled)

### TypeScript props

```tsx
type Props = { color: string }

const Badge = styled.span<Props>`
  color: ${(p) => p.color};
`

<Badge color="tomato">New</Badge>
```
<!-- {: data-highlight="styled.span<Props>"} -->

TSX works with the default transform; add a type parameter to type props used in interpolations.

See: [TypeScript API](https://github.com/callstack/linaria/blob/master/docs/TYPESCRIPT.md)

## Styles
<!-- {: .-three-column} -->

### Nest selectors

```js
const Button = styled.button`
  color: black;

  &:hover {
    color: blue;
  }

  &::after {
    content: '→';
  }
`
```
<!-- {: data-highlight="&:hover"} -->

`&` is the generated class, so the output is `.hash:hover` rather than a separate selector.

See: [Nesting](https://github.com/callstack/linaria/blob/master/docs/BASICS.md)

### Media queries

```js
const Box = styled.div`
  padding: 8px;

  @media (min-width: 600px) {
    padding: 16px;
  }
`
```
<!-- {: data-highlight="@media"} -->

Media queries nest inside the tag and are scoped to the component.

See: [Nesting](https://github.com/callstack/linaria/blob/master/docs/BASICS.md)

### Keyframes

```js
const Spinner = styled.div`
  animation: spin 1s linear infinite;

  @keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
`
```
<!-- {: data-highlight="@keyframes"} -->

Linaria renames the animation per class at build time, as `spin-s596u7t`, so it cannot clash.

See: [Keyframes](https://github.com/callstack/linaria/blob/master/docs/BASICS.md)

### Global styles

```js
import { css } from '@linaria/core'

export const globals = css`
  :global() {
    html {
      box-sizing: border-box;
    }

    body {
      margin: 0;
    }
  }
`
```
<!-- {: data-highlight=":global()"} -->

Rules inside `:global()` are emitted unscoped. Import the module once from your entry file.

See: [Global styles](https://github.com/callstack/linaria/blob/master/docs/BASICS.md)

### Refer to a component

```js
const Paragraph = styled.p`
  color: #555;
`

const Article = styled.article`
  ${Paragraph} {
    margin: 16px;
  }
`
```
<!-- {: data-highlight="${Paragraph}"} -->

Interpolating a styled component turns it into its class selector, so the rule targets every `Paragraph` inside `Article`.

See: [Referring to components](https://github.com/callstack/linaria/blob/master/docs/BASICS.md)

## Dynamic styles

### Props in styled

```jsx
const Badge = styled.span`
  color: ${(props) => props.color};
`

<Badge color="tomato">New</Badge>
```
<!-- {: data-highlight="props.color"} -->

A function interpolation compiles to a CSS custom property, set inline on the rendered element.

See: [Prop-based styles](https://github.com/callstack/linaria/blob/master/docs/BASICS.md)

### CSS variables

```jsx
const box = css`
  width: var(--box-size);
`

<div className={box} style={{ '--box-size': size }} />
```
<!-- {: data-highlight="var(--box-size)"} -->

The `css` tag cannot read props, so pass a dynamic value through a custom property on `style`.

See: [CSS custom properties](https://github.com/callstack/linaria/blob/master/docs/DYNAMIC_STYLES.md)

### Data attributes

```jsx
const status = css`
  &[data-state="ok"] { color: green; }
  &[data-state="bad"] { color: red; }
`

<div className={status} data-state="ok" />
```
<!-- {: data-highlight="data-state"} -->

When the possible values are known up front, switch whole rules with an attribute instead of inline styles.

See: [Data attributes](https://github.com/callstack/linaria/blob/master/docs/DYNAMIC_STYLES.md)

## Composition

### Extend a component

```jsx
const Button = styled.button`
  background: royalblue;
`

const DangerButton = styled(Button)`
  background: crimson;
`
```
<!-- {: data-highlight="styled(Button)"} -->

The new component renders both classes, so the later rules win where both set the same property.

See: [Overriding styles](https://github.com/callstack/linaria/blob/master/docs/BASICS.md)

### Style a custom component

```jsx
function Card({ className, title }) {
  return (
    <div className={className}>
      {title}
    </div>
  )
}

const StyledCard = styled(Card)`
  border: 1px solid gray;
`

<StyledCard title="Hello" />
```
<!-- {: data-highlight="styled(Card)"} -->

The wrapped component must forward `className`; without it the generated class never reaches the DOM.

See: [Custom components](https://github.com/callstack/linaria/blob/master/docs/BASICS.md)

### Swap the element with the as prop

```jsx
const Button = styled.button`
  background: royalblue;
`

<Button as="a" href="/start">Start</Button>
```
<!-- {: data-highlight='as="a"'} -->

`as` swaps the rendered tag. Use `forwardedAs` to pass the choice through a wrapped component.

See: [styled API](https://github.com/callstack/linaria/blob/master/docs/API.md#styled)

### Merge class names

```js
import { cx } from '@linaria/core'

const bold = css`font-weight: bold;`
const red = css`color: tomato;`

cx(bold, isActive && red)
```
<!-- {: data-highlight="cx(bold"} -->

`cx` joins truthy class names and drops `false`, `null`, and `undefined`.

See: [cx](https://github.com/callstack/linaria/blob/master/docs/API.md)

## Theming

### CSS variable themes

```jsx
const dark = css`
  --bg: #111;
  --fg: #eee;
`

const Panel = styled.div`
  background: var(--bg, white);
  color: var(--fg, black);
`

<div className={dark}><Panel>...</Panel></div>
```
<!-- {: data-highlight="--bg"} -->

A theme class sets variables that descendants inherit. Give every `var()` a fallback for when no theme class is present.

See: [Theming](https://github.com/callstack/linaria/blob/master/docs/THEMING.md)

### Class-based themes

```js
const Header = styled.h1`
  .theme-dark & {
    color: white;
  }

  .theme-light & {
    color: black;
  }
`
```
<!-- {: data-highlight=".theme-dark &; .theme-light &"} -->

Nesting the theme class before `&` works in browsers without custom property support.

See: [Theming](https://github.com/callstack/linaria/blob/master/docs/THEMING.md)

## Atomic CSS

### Atomic class names

```jsx
import { css } from '@linaria/atomic'

const blue = css`
  background: blue;
  border: 1px solid black;
`

<div className={blue} />
```
<!-- {: data-highlight="@linaria/atomic"} -->

#### Output

```css
.atm_26_13q2bts{background:blue;}
.atm_3f_97hwo{border:1px solid black;}
```

Install `@linaria/atomic` first. Each declaration becomes its own class, and duplicate declarations are reused across components.

See: [Atomic CSS](https://github.com/callstack/linaria/blob/master/docs/ATOMIC_CSS.md)

### Dedupe atoms

```jsx
import { cx } from '@linaria/core'
import { css } from '@linaria/atomic'

const red = css`background: red;`
const blue = css`background: blue;`

<div className={cx(red, blue)} />
```
<!-- {: data-highlight="cx(red"} -->

`cx` keeps the last atom for each property, so application order decides which background wins.

See: [Atomic CSS](https://github.com/callstack/linaria/blob/master/docs/ATOMIC_CSS.md)

## Configuration
<!-- {: .-three-column} -->

### Display names

#### wyw-in-js.config.mjs

```js
export default {
  displayName: true,
}
```
<!-- {: data-highlight="displayName"} -->

#### Output

```css
.title_ti8btj{color:rebeccapurple;}
```

Class names gain a prefix from the variable or component name, which makes the CSS readable in devtools.

See: [displayName](https://github.com/callstack/linaria/blob/master/docs/CONFIGURATION.md)

### Class name slugs

#### wyw-in-js.config.mjs

```js
export default {
  classNameSlug: '[title]',
}
```
<!-- {: data-highlight="classNameSlug"} -->

#### Output

```css
.title{color:rebeccapurple;}
```

Set a fixed slug to drop the hash entirely. Keep titles unique when you do.

See: [classNameSlug](https://github.com/callstack/linaria/blob/master/docs/CONFIGURATION.md)

### Evaluation strategy

#### wyw-in-js.config.mjs

```js
export default {
  eval: { strategy: 'execute' },
}
```
<!-- {: data-highlight="eval: { strategy: 'execute' }"} -->

`hybrid` is the default and resolves static values first. `static` rejects evaluation, while `execute` runs imports at build time.

See: [Configuration](https://github.com/callstack/linaria/blob/master/docs/CONFIGURATION.md)

## Server rendering

### Collect critical CSS

```js
import { collect } from '@linaria/server'

const { critical, other } = collect(html, css)
```
<!-- {: data-highlight="collect(html"} -->

Install `@linaria/server` first. `collect` returns the rules the rendered HTML uses and the rest, so the first paint loads less CSS. Pass the built stylesheet text as `css`.

See: [Critical CSS](https://github.com/callstack/linaria/blob/master/docs/CRITICAL_CSS.md)

### Serve the page

```jsx
app.get('/', (req, res) => {
  const html = renderToString(<App />)
  const { critical } = collect(html, css)

  res.send(`<style>${critical}</style>${html}`)
})
```
<!-- {: data-highlight="critical"} -->

Inlines the critical rules; serve the remaining CSS from a separate stylesheet. `css` is the stylesheet text and `html` is the rendered page.

See: [Critical CSS](https://github.com/callstack/linaria/blob/master/docs/CRITICAL_CSS.md)

## Also see

- [Atomic CSS](https://github.com/callstack/linaria/blob/master/docs/ATOMIC_CSS.md)
- [Theming](https://github.com/callstack/linaria/blob/master/docs/THEMING.md)
- [Examples](https://github.com/callstack/linaria/tree/master/examples)
- [WyW-in-JS](https://wyw-in-js.dev/)

---
title: StyleX
subtitle: Compile-time CSS-in-JS
logo: { src: /assets/logos/stylex.svg }
category: CSS
created_at: 2026-12-04
updated: 2026-12-04
last_verified_at: 2026-12-04
last_verified_with: "StyleX 0.19.2."
tier: t2
fragments:
  - "stylex.create("
  - "stylex.props("
  - "stylex.attrs("
  - "defineVars("
  - "createTheme("
  - "keyframes("
  - "firstThatWorks("
  - "when.ancestor("
  - "default:"
  - "':hover':"
  - "@media ("
  - "x.color("
  - "sx={styles."
  - "'::placeholder'"
  - "StyleXStyles"
  - "animationName"
keywords: [StyleX, stylex.create, stylex.props, CSS-in-JS, atomic CSS, theming]
intro: |
  StyleX is Meta's compile-time CSS-in-JS library that generates atomic CSS and merges styles deterministically.
links:
  - title: StyleX documentation
    url: https://stylexjs.com/docs/learn
  - title: API reference
    url: https://stylexjs.com/docs/api
  - title: GitHub repository
    url: https://github.com/facebook/stylex
---

## Get started
<!-- {: .-three-column} -->

### Install

```sh
npm install @stylexjs/stylex
npm install -D @stylexjs/unplugin
```

The unplugin compiles styles and emits CSS; Babel and PostCSS work for custom pipelines.

See: [Installation](https://stylexjs.com/docs/learn/installation)

### Set up Vite

```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import stylex from '@stylexjs/unplugin'

export default defineConfig({
  plugins: [
    stylex.vite({ useCSSLayers: true }),
    react(),
  ],
})
```
<!-- {: data-highlight="stylex.vite("} -->

Import one global CSS file from the root so Vite emits the generated CSS.

See: [Vite setup](https://stylexjs.com/docs/learn/installation/vite/)

### First style

```jsx
import * as stylex from '@stylexjs/stylex'

const styles = stylex.create({
  root: {
    padding: 16,
    color: 'rebeccapurple',
  },
})

export function Card() {
  return (
    <div {...stylex.props(styles.root)}>
      Hello
    </div>
  )
}
```
<!-- {: data-highlight="stylex.props("} -->

`props()` returns `className` and `style` to spread onto host elements.

See: [Using styles](https://stylexjs.com/docs/learn/styling-ui/using-styles/)

## Styles
<!-- {: .-three-column} -->

### Create styles

```jsx
const styles = stylex.create({
  base: {
    fontSize: 16,
    lineHeight: 1.5,
    color: 'rgb(60, 60, 60)',
  },
  highlighted: {
    color: 'rebeccapurple',
  },
})
```
<!-- {: data-highlight="stylex.create("} -->

Each key is a style object; values must be statically analyzable.

See: [Defining styles](https://stylexjs.com/docs/learn/styling-ui/defining-styles/)

### Apply styles

```jsx
<div
  {...stylex.props(
    styles.base,
    isActive && styles.highlighted,
    props.style,
  )}
/>
```
<!-- {: data-highlight="isActive && styles.highlighted"} -->

Later styles win; `null`, `undefined`, and `false` are ignored.

See: [Using styles](https://stylexjs.com/docs/learn/styling-ui/using-styles/)

### Pseudo-classes

```jsx
const styles = stylex.create({
  button: {
    backgroundColor: {
      default: 'lightblue',
      ':hover': 'blue',
      ':active': 'darkblue',
    },
  },
})
```
<!-- {: data-highlight="default; ':hover'; ':active'"} -->

Contextual values need a `default` case, even when it is `null`.

See: [Defining styles](https://stylexjs.com/docs/learn/styling-ui/defining-styles/)

### Pseudo-elements

```jsx
const styles = stylex.create({
  input: {
    '::placeholder': { color: '#999' },
    color: {
      default: '#333',
      ':invalid': 'red',
    },
  },
})
```
<!-- {: data-highlight="'::placeholder'"} -->

Declare pseudo-elements as top-level keys inside a style object.

See: [Defining styles](https://stylexjs.com/docs/learn/styling-ui/defining-styles/)

### Unset styles

```jsx
const styles = stylex.create({
  base: {
    color: null,
  },
})
```
<!-- {: data-highlight="null"} -->

`null` removes a previous StyleX value and emits no CSS.

See: [Using styles](https://stylexjs.com/docs/learn/styling-ui/using-styles/)

## Conditions
<!-- {: .-three-column} -->

### Media queries

```jsx
const styles = stylex.create({
  base: {
    width: {
      default: 800,
      '@media (max-width: 800px)': '100%',
      '@media (min-width: 1540px)': 1366,
    },
  },
})
```
<!-- {: data-highlight="@media (max-width: 800px)"} -->

`@` rules live inside style values, not in separate blocks.

See: [Defining styles](https://stylexjs.com/docs/learn/styling-ui/defining-styles/)

### Combine conditions

```jsx
const HOVER = '@media (hover: hover)'

const styles = stylex.create({
  button: {
    transform: {
      default: 'scale(1)',
      ':hover': {
        default: null,
        [HOVER]: 'scale(1.1)',
      },
      ':active': 'scale(0.9)',
    },
  },
})
```
<!-- {: data-highlight="[HOVER]"} -->

Nest conditions to combine a media query with a pseudo-class.

See: [Defining styles](https://stylexjs.com/docs/learn/styling-ui/defining-styles/)

### Fallback values

```jsx
const styles = stylex.create({
  header: {
    position: stylex.firstThatWorks(
      'sticky', '-webkit-sticky', 'fixed'
    ),
  },
})
```
<!-- {: data-highlight="firstThatWorks("} -->

The first value the browser supports wins, like stacked CSS declarations.

See: [stylex.firstThatWorks](https://stylexjs.com/docs/api/javascript/firstThatWorks)

### Contextual selectors

#### Styles

```jsx
const HOVER =
  stylex.when.ancestor(':hover')

const styles = stylex.create({
  card: {
    backgroundColor: {
      default: 'blue',
      [HOVER]: 'red',
    },
  },
})
```
<!-- {: data-highlight="when.ancestor("} -->

#### Markup

```jsx
const marker = stylex.defaultMarker();

<div {...stylex.props(marker)}>
  <div
    {...stylex.props(styles.card)}
  >
    Card
  </div>
</div>
```

Mark the observed node; `descendant`, `anySibling`, and `siblingAfter` rely on `:has()`.

See: [stylex.when.*](https://stylexjs.com/docs/api/javascript/when/)

## Variants
<!-- {: .-three-column} -->

### Variant map

```jsx
const colorVariants = stylex.create({
  primary: {
    backgroundColor: {
      default: 'blue',
      ':hover': 'darkblue',
    },
    color: 'white',
  },
  secondary: {
    backgroundColor: 'gray',
    color: 'white',
  },
});

<button
  {...stylex.props(colorVariants[color])}
/>
```
<!-- {: data-highlight="colorVariants[color]"} -->

A property lookup replaces a dedicated variant API.

See: [Variants](https://stylexjs.com/docs/learn/recipes/variants)

### Compound variants

```jsx
const styles = stylex.create({
  base: { borderWidth: 0 },
  disabled: { cursor: 'not-allowed' },
})
const sizeVariants = stylex.create({
  small: { fontSize: '1rem' },
  medium: { fontSize: '1.2rem' },
});

<button
  {...stylex.props(
    styles.base,
    colorVariants[color],
    sizeVariants[size],
    disabled && styles.disabled,
  )}
/>
```
<!-- {: data-highlight="disabled && styles.disabled"} -->

Extra styles merge after variants, so the last match wins.

See: [Variants](https://stylexjs.com/docs/learn/recipes/variants)

### Style props

```tsx
import type {
  StyleXStyles,
} from '@stylexjs/stylex'

type Props = {
  style?: StyleXStyles
}

function Box({ style, ...props }: Props) {
  return (
    <div
      {...props}
      {...stylex.props(
        styles.base,
        style,
      )}
    />
  )
}
```
<!-- {: data-highlight="style?: StyleXStyles"} -->

Accept caller styles as `StyleXStyles`; apply them after local styles.

See: [Static types](https://stylexjs.com/docs/learn/static-types)

## Theming
<!-- {: .-three-column} -->

### Define variables

#### tokens.stylex.js

```js
import * as stylex from '@stylexjs/stylex'

export const colors = stylex.defineVars({
  accent: 'blue',
  background: 'white',
  line: 'gray',
})
```
<!-- {: data-highlight="defineVars("} -->

Named exports must live in a `.stylex.*` file, such as `.stylex.js` or `.stylex.ts`.

See: [Defining variables](https://stylexjs.com/docs/learn/theming/defining-variables/)

### Create a theme

```jsx
const dark = stylex.createTheme(colors, {
  accent: 'lightblue',
  background: 'black',
  line: 'lightgray',
});

<div {...stylex.props(dark)}>
  {children}
</div>
```
<!-- {: data-highlight="createTheme("} -->

Apply the returned style at the root of the subtree to theme it.

See: [stylex.createTheme](https://stylexjs.com/docs/api/javascript/createTheme/)

### Variables by media

```js
const DARK =
  '@media (prefers-color-scheme: dark)'

export const colors = stylex.defineVars({
  background: {
    default: 'white',
    [DARK]: 'black',
  },
  accent: {
    default: 'blue',
    [DARK]: 'lightblue',
  },
})
```
<!-- {: data-highlight="[DARK]"} -->

Variable values accept `@media` and `@supports` conditions.

See: [Defining variables](https://stylexjs.com/docs/learn/theming/defining-variables/)

### Static constants

```js
export const breakpoints =
  stylex.defineConsts({
    small: '@media (max-width: 600px)',
    large: '@media (min-width: 1025px)',
  })
```
<!-- {: data-highlight="defineConsts("} -->

Constants are inlined at build time; they emit no CSS variables.

See: [stylex.defineConsts](https://stylexjs.com/docs/api/javascript/defineConsts/)

## Animation

### Keyframes

```jsx
const pulse = stylex.keyframes({
  '0%': { transform: 'scale(1)' },
  '50%': { transform: 'scale(1.1)' },
  '100%': { transform: 'scale(1)' },
})

const styles = stylex.create({
  pulse: {
    animationName: pulse,
    animationDuration: '1s',
    animationIterationCount: 'infinite',
  },
})
```
<!-- {: data-highlight="keyframes("} -->

Declare keyframes in the same file where they are used.

See: [stylex.keyframes](https://stylexjs.com/docs/api/javascript/keyframes/)

### Chain animations

```jsx
const fadeIn = stylex.keyframes({
  from: { opacity: 0 },
  to: { opacity: 1 },
})
const expand = stylex.keyframes({
  from: { maxHeight: '0px' },
  to: { maxHeight: '1000px' },
})

const styles = stylex.create({
  open: {
    animationName: `${fadeIn}, ${expand}`,
    animationDuration: '1s, 1s',
  },
})
```
<!-- {: data-highlight="${fadeIn}, ${expand}"} -->

Comma-separated animation values run together on one element.

See: [stylex.keyframes](https://stylexjs.com/docs/api/javascript/keyframes/)

## Dynamic values
<!-- {: .-three-column} -->

### Dynamic styles

```jsx
const styles = stylex.create({
  bar: (height) => ({
    height,
  }),
});

<div
  {...stylex.props(styles.bar(height))}
/>
```
<!-- {: data-highlight="styles.bar(height)"} -->

Function bodies must be object literals; values become CSS variables.

See: [Defining styles](https://stylexjs.com/docs/learn/styling-ui/defining-styles/)

### Inline atoms

```jsx
import x from '@stylexjs/atoms'

<button
  {...stylex.props(
    x.display.flex,
    x.gap._8px,
    x.color(color),
  )}
/>
```
<!-- {: data-highlight="x.color(color)"} -->

Install `@stylexjs/atoms` to write one-off styles without a namespace.

See: [@stylexjs/atoms](https://stylexjs.com/docs/api/javascript/atoms/)

### sx shorthand

```jsx
<button sx={styles.root}>Save</button>
```
<!-- {: data-highlight="sx={styles.root}"} -->

The compiler rewrites `sx` to `props()` on lowercase DOM elements only.

See: [stylex.props](https://stylexjs.com/docs/api/javascript/props/)

### Non-React attrs

```jsx
<div
  {...stylex.attrs(
    styles.root,
    isActive && styles.active,
  )}
/>
```
<!-- {: data-highlight="attrs("} -->

Returns `class` and a serialized `style` string for other frameworks.

See: [stylex.attrs](https://stylexjs.com/docs/api/javascript/attrs/)

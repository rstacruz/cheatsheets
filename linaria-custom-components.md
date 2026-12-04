---
title: How to style a custom React component in Linaria
link_title: Linaria custom components
subtitle: Wrapping components with styled
logo: { set: icon-park-outline, name: paint }
category: CSS
layout: snippet
parent: /linaria
description: 'Give the component a `className` prop (and `style` for dynamic values) before wrapping it with `styled(Card)`.'
last_verified_with: "Linaria 8.4.0, WyW-in-JS 2.7.2, React 19.3.1."
created_at: 2026-12-03
updated: 2026-12-04
links:
  - title: Styling custom components
    url: https://github.com/callstack/linaria/blob/master/docs/BASICS.md
  - title: Linaria cheatsheet
    url: /linaria
---

## Custom components
<!-- {: .-snippets} -->

### Forward className
<!-- {: .-snippet} -->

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
```
<!-- {: data-highlight="className"} -->

**Applies the generated class.** Without the `className` prop the styles are extracted but never reach the DOM. See [Custom components](https://github.com/callstack/linaria/blob/master/docs/BASICS.md).

### Forward style for dynamic values
<!-- {: .-snippet} -->

```jsx
function Card({ className, style, title }) {
  return (
    <div className={className} style={style}>
      {title}
    </div>
  )
}

const StyledCard = styled(Card)`
  border-radius: ${(p) => p.radius}px;
`
```
<!-- {: data-highlight="style"} -->

**Carries dynamic values.** Prop interpolations arrive as custom properties, so the wrapper must pass `style` through too. See [Custom components](https://github.com/callstack/linaria/blob/master/docs/BASICS.md).

### Swap the element with forwardedAs
<!-- {: .-snippet} -->

```jsx
const Link = ({ as: Tag = 'a', ...props }) => (
  <Tag {...props} />
)

const StyledLink = styled(Link)`
  color: rebeccapurple;
`

<StyledLink forwardedAs="button">Go</StyledLink>
```
<!-- {: data-highlight="forwardedAs"} -->

**Passes the choice through.** `as` would replace the wrapper; `forwardedAs` reaches the wrapped component instead. See [styled API](https://github.com/callstack/linaria/blob/master/docs/API.md#styled).

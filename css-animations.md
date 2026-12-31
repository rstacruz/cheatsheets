---
title: CSS animations
subtitle: Keyframes and transitions
logo: { set: icon-park-outline, name: play }
category: CSS
parent: /css
created_at: 2026-12-02
updated: 2026-12-02
last_verified_at: 2026-12-02
last_verified_with: "CSS Animations Level 1, CSS Transitions Level 1, CSS Transforms Level 2."
tier: t3
fragments:
  - "transition:"
  - "@keyframes"
  - "animation:"
  - "ease-in-out"
  - "cubic-bezier("
  - "infinite"
  - "alternate"
  - "forwards"
  - "paused"
  - "transform:"
  - "translateX("
  - "scale(1.1)"
  - "rotate(360deg)"
  - "will-change:"
  - "prefers-reduced"
keywords: [CSS animations, keyframes, transitions, transforms, easing, reduced motion]
intro: |
  Reference for CSS transitions, keyframes, transforms, and easing, with shorthand forms and performance notes.
links:
  - title: Using CSS animations
    url: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_animations/Using_CSS_animations
  - title: Using CSS transitions
    url: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_transitions/Using_CSS_transitions
  - title: CSS Animations Level 1
    url: https://www.w3.org/TR/css-animations-1/
---

## Transitions
<!-- {: .-three-column} -->

### Hover effect

```css
.button {
  transition: transform 200ms ease,
    background-color 200ms ease;
}

.button:hover {
  background-color: rebeccapurple;
  transform: translateY(-2px);
}
```
<!-- {: data-highlight="transition:"} -->

Declare the transition on the base state so it reverses on hover out.

See: [Using CSS transitions](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_transitions/Using_CSS_transitions)

### Easing

| Value                    | Curve                |
| ------------------------ | -------------------- |
| `ease`                   | Slow, fast, slow     |
| `linear`                 | Constant speed       |
| `ease-in`                | Slow start           |
| `ease-out`               | Slow end             |
| `ease-in-out`            | Slow start and end   |
| ---                      | ---                  |
| `steps(4)`               | Four discrete frames |
| `cubic-bezier(.4,0,.2,1)` | Custom curve        |

<!-- {: .-key-values} -->

`ease` is the default; `linear` suits continuous rotation.

See: [easing functions](https://developer.mozilla.org/en-US/docs/Web/CSS/animation-timing-function)

## Transition syntax

### Shorthand
<!-- {: .-full-width} -->

|               | property    | duration | easing | delay  |
| ------------- | ----------- | -------- | ------ | ------ |
| `transition:` | `transform` | `200ms`  | `ease` | `100ms` |
|               | property    | duration | easing | delay  |

<!-- {: .-css-breakdown} -->

See: [transition](https://developer.mozilla.org/en-US/docs/Web/CSS/transition)

### Multiple properties

```css
transition-property: transform, opacity;
transition-duration: 0.3s, 0.5s;
```
<!-- {: data-highlight="transition-property; transition-duration"} -->

Each duration pairs with the property at the same position.

See: [transition-property](https://developer.mozilla.org/en-US/docs/Web/CSS/transition-property)

## Keyframes
<!-- {: .-three-column} -->

### From and to

```css
@keyframes slide {
  from { transform: translateX(0); }
  to { transform: translateX(100px); }
}
```
<!-- {: data-highlight="from; to"} -->

`from` and `to` are aliases for `0%` and `100%`.

See: [@keyframes](https://developer.mozilla.org/en-US/docs/Web/CSS/@keyframes)

### Percentage stops

```css
@keyframes bounce {
  50% { transform: translateY(-10px); }
}
```
<!-- {: data-highlight="50%"} -->

Add as many stops as the motion needs.

See: [@keyframes](https://developer.mozilla.org/en-US/docs/Web/CSS/@keyframes)

### Animation shorthand

```css
animation: 2s ease-in-out 100ms
  infinite alternate both pulse;
```
<!-- {: data-highlight="animation:"} -->

Values can appear in any order; the first `<time>` value is the duration and the second is the delay. Put the keyframe name last so it cannot be read as another keyword.

See: [animation](https://developer.mozilla.org/en-US/docs/Web/CSS/animation)

### Properties

| Property                     | Value                         |
| ---------------------------- | ----------------------------- |
| `animation-name`             | Keyframe name                 |
| `animation-duration`          | Time to run                   |
| `animation-timing-function`  | Easing                        |
| `animation-delay`             | Time to wait                  |
| ---                          | ---                           |
| `animation-iteration-count`  | Number or `infinite`          |
| `animation-direction`        | `normal`, `alternate`         |
| `animation-fill-mode`        | `none`, `forwards`, `both`    |
| `animation-play-state`       | `running`, `paused`           |

<!-- {: .-key-values} -->

See: [animation properties](https://developer.mozilla.org/en-US/docs/Web/CSS/animation)

### Loop and alternate

```css
animation: bounce 1s ease
  infinite alternate;
```
<!-- {: data-highlight="infinite; alternate"} -->

`alternate` plays every other iteration backwards.

See: [animation-iteration-count](https://developer.mozilla.org/en-US/docs/Web/CSS/animation-iteration-count)

### Pause and resume

```css
.paused {
  animation-play-state: paused;
}
```
<!-- {: data-highlight="animation-play-state"} -->

A paused animation holds its current frame; remove the class to resume.

See: [animation-play-state](https://developer.mozilla.org/en-US/docs/Web/CSS/animation-play-state)

## Common patterns
<!-- {: .-three-column} -->

### Spin

```css
@keyframes spin {
  to { transform: rotate(360deg); }
}

.spinner {
  animation: spin 1s linear infinite;
}
```
<!-- {: data-highlight="spin"} -->

`linear` keeps a loader's speed constant.

See: [rotate()](https://developer.mozilla.org/en-US/docs/Web/CSS/transform-function/rotate)

### Pulse

```css
@keyframes pulse {
  50% { transform: scale(1.1); }
}

.badge {
  animation: pulse 2s ease infinite;
}
```
<!-- {: data-highlight="pulse"} -->

Use a short pulse to draw attention to a call to action.

See: [scale()](https://developer.mozilla.org/en-US/docs/Web/CSS/transform-function/scale)

### Shake

```css
@keyframes shake {
  25% { transform: translateX(-4px); }
  75% { transform: translateX(4px); }
}

.error {
  animation: shake 300ms ease;
}
```
<!-- {: data-highlight="shake"} -->

Pair the animation with a form error message.

See: [translate()](https://developer.mozilla.org/en-US/docs/Web/CSS/transform-function/translate)

### Fade in

```css
@keyframes fade-in {
  from { opacity: 0; }
  to { opacity: 1; }
}

.card {
  animation: fade-in 300ms ease;
}
```
<!-- {: data-highlight="fade-in"} -->

Animate opacity for a subtle reveal.

See: [opacity](https://developer.mozilla.org/en-US/docs/Web/CSS/opacity)

## Transforms
<!-- {: .-three-column} -->

### Translate

```css
transform: translate(50px, 100px);
```
<!-- {: data-highlight="translate("} -->

Prefer `translate()` over `top` and `left` when moving an element.

See: [translate()](https://developer.mozilla.org/en-US/docs/Web/CSS/transform-function/translate)

### Rotate and scale

```css
transform: scale(1.5) rotate(45deg);
```
<!-- {: data-highlight="scale(; rotate("} -->

Functions apply from right to left.

See: [transform](https://developer.mozilla.org/en-US/docs/Web/CSS/transform)

### Transform order

![Two rows of squares show that translateX() rotate() lands right while rotate() translateX() lands diagonally](/assets/illustrations/css-transform-order.svg "The rightmost function runs first, so order changes where the square lands.")
<!-- {: .-figure } -->

```css
transform: translateX(50px) rotate(45deg)
  scale(1.5);
```
<!-- {: data-highlight="transform:"} -->

Order changes the result: `translateX() rotate()` lands right, while `rotate() translateX()` lands diagonally.

See: [transform](https://developer.mozilla.org/en-US/docs/Web/CSS/transform)

### Origin

```css
transform-origin: bottom right;
```
<!-- {: data-highlight="transform-origin"} -->

Set the anchor point for rotations and scaling.

See: [transform-origin](https://developer.mozilla.org/en-US/docs/Web/CSS/transform-origin)

### Perspective

```css
.parent {
  perspective: 1000px;
}

.card {
  transform: rotateY(45deg);
}
```
<!-- {: data-highlight="perspective:"} -->

Set perspective on the parent; use `preserve-3d` for nested 3D.

See: [transform-style](https://developer.mozilla.org/en-US/docs/Web/CSS/transform-style)

## Performance and accessibility
<!-- {: .-three-column} -->

### Animate cheap properties

```css
.card {
  transition: opacity 200ms,
    transform 200ms;
}
```
<!-- {: data-highlight="transform; opacity"} -->

Opacity and transform can run on the compositor without layout or paint.

See: [Animation performance](https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/Animation_performance_and_frame_rate)

### Avoid layout work

| Avoid           | Use instead |
| --------------- | ----------- |
| `width`, `height` | `scale()` |
| `top`, `left`   | `translate()` |

<!-- {: .-headers} -->

Animating geometry triggers layout on every frame.

See: [Animation performance](https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/Animation_performance_and_frame_rate)

### will-change

```css
.card {
  will-change: transform;
}
```
<!-- {: data-highlight="will-change"} -->

Add it just before motion starts; leaving it on costs memory.

See: [will-change](https://developer.mozilla.org/en-US/docs/Web/CSS/will-change)

### Reduced motion

```css
@media (prefers-reduced-motion: reduce) {
  .spinner { animation: none; }
}
```
<!-- {: data-highlight="prefers-reduced-motion"} -->

Stop or shorten motion when the OS asks for less.

See: [prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion)

## Also see

- [CSS cheatsheet](./css)
- [CSS variables](./css-variables)
- [CSS nesting](./css-nesting)
<!-- {: .-also-see} -->

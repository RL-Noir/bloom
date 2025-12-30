# Bloom

![Version](https://img.shields.io/badge/version-v0%2E1-blue)

A context-aware CSS engine for fluid, expressive typography.

---

## The Idea

Typography should adapt naturally to its container, not remain static or snap at breakpoints. The  text should simply know how big to be based on the space it's in.

**Bloom is one implementation of fluid scaling** — specifically via a single rem-based `--fluid` unit that drives proportional, context-aware scaling across viewport and container contexts.

> Bloom is intentionally accessible. All fluid sizes in bloom are rem-based. If a user changes their browser's default font size, the entire scale adjusts proportionally.

---

## The Fluid Engine

Bloom scales across a defined viewport range:

```css
/* Default Range */
--vp-min: 20rem; /* ~320px  — minimum size */
--vp-max: 120rem; /* ~1920px — maximum size */
```

Within that range, Bloom computes a single normalized unit — `--fluid` — used as the driver for all
FLUID values.

**Implementation:** All fluid values follow one formula:

```txt
size = base + scale * var(--fluid) * var(--intensity)
```

```css
:root {
  --fs-h1: calc(1.75rem + 4.25 * var(--fluid) * var(--intensity));
}
```

Where:

- base → your minimum size (rem)
- scale → how much the value can grow
- intensity → how aggressively it grows (default: 1) within context
- fluid → a normalized interpolation value derived from the active context (viewport or container)

It stays predictable, proportional, and explicitly controlled.

---

## Intensity

FLUID values have a multiplier called **intensity** — it controls how aggressively they grow inside
their context.

By default, global intensity is set to 1 (neutral).

Higher intensity = more dramatic growth. Lower intensity = calmer, flatter scaling.
Set `--intensity` on any container. The closest override wins.

```css
.hero {
  --intensity: var(--intensity-max);
} /* 2× growth  */
.sidebar {
  --intensity: var(--intensity-soft);
} /* 0.75× growth */
```

Available aliases:

| Token                  | Multiplier |
| ---------------------- | ---------- |
| `--intensity-subtle`   | 0.5×       |
| `--intensity-soft`     | 0.75×      |
| `--intensity-strong`   | 1.5×       |
| `--intensity-max`      | 2×         |

*Recommended: Design at default --intensity, then adjust based on visual needs.*

---

## Context Switching

By default, all FLUID values respond to the viewport. But sometimes a component lives inside a
layout where the viewport isn’t the meaningful unit — the container is.

Wrap a section in .fluid-scope and Bloom switches its scaling context from:

```txt
100vw → 100cqi
```

Meaning: every fluid token inside now grows in proportion to that container’s width, not the full
screen.

```html
<div class="fluid-scope">
  <h2>Scales with this container, not the screen.</h2>
</div>
```

This uses container queries.

Support: Chrome 105+, Safari 16+, Firefox 110+. If unsupported, browsers simply fall back to
viewport-based scaling.

---

## Getting Started

Link the engine to your project:

```html
<link rel="stylesheet" href="bloom.css">
```

Bloom auto-enables fluid typography the moment it loads:

```html
<h1>Scales with the viewport.</h1>
<p>Body text scales too.</p>

<div class="fluid-scope">
  <h2>Scales with this container.</h2>
</div>

<section style="--intensity: var(--intensity-max)">
  <h1>Scales dramatically.</h1>
</section>
```

---

## Customizing Tokens (Optional)

Override system behavior in your own stylesheet. Examples below.

### Override viewport bounds

```css
:root {
  --vp-min: 20rem;
  --vp-max: 90rem;
}
```

### Override fluid typography scale

Increase the base to raise the floor — text is never smaller than this.
Increase the scale to grow faster across the viewport range.

```css
:root {
  --fs-h1: calc(1.75rem + 4.25 * var(--fluid) * var(--intensity));
}
```

---

*Coded by [RL-Noir](https://github.com/RL-Noir).*
*Bloom is an experiment in spatial logic. Fork it, break it, use what works.*

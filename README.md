# Bloom

![Version](https://img.shields.io/badge/version-v0%2E2%2E0-blue)

A context-aware CSS engine for fluid, expressive typography and spacing.

**[See it in action →](https://rl-noir.github.io/bloom/)** — the demo walks through the engine, amplitude, context switching, and the full token scale interactively.

---

## The Idea

Type and spacing should adapt naturally to the space they live in, not remain static or snap at breakpoints. Bloom gives you one normalized scalar — `--fluid` — that you plug into your own size calculations.

---

## The Fluid Engine

Every fluid token follows one formula:

```txt
size = base + growth * var(--fluid) * var(--amp)
```

```css
--fs-h1: calc(3rem + 3rem * var(--fluid) * var(--amp));
```

`--fluid` is a unitless scalar, `0 → 1`, interpolated between `--vp-min` (20rem / 320px) and `--vp-max` (90rem / 1440px). `--amp` is a growth multiplier (default `1`) — see below.

---

## Amplitude

`--amp` scales how aggressively fluid tokens grow, without touching their base size. Set it on any container; the closest override wins.

```css
.hero { --amp: 2; }    /* growth doubled */
.sidebar { --amp: 0.5; } /* growth halved */
```

---

## Context Switching

By default, fluid tokens respond to the viewport. Wrap a section in `.fluid-scope` to switch its children's context to the container's inline size instead:

```html
<div class="fluid-scope">
  <h2>Scales with this container, not the screen.</h2>
</div>
```

`.fluid-scope` needs at least one child element — it can't wrap bare text directly. Uses container queries: Chrome 105+, Safari 16+, Firefox 110+ (falls back to viewport scaling otherwise).

---

## Fluid Tokens

**Typography:** `--fs-display`, `--fs-h1` … `--fs-h5`, `--fs-body-lg`, `--fs-body`, `--fs-body-sm`, `--fs-label`, `--fs-caption`, plus `--lh-tight` / `-snug` / `-cozy` / `-base` / `-relaxed`

**Spacing:** `--space-xs` … `--space-5xl`

Utility classes (`.h1`–`.h6`, `.text-display`, `.text-body`, `.text-body-lg`, `.text-body-sm`, `.text-label`, `.text-caption`) mirror the bare semantic elements for cases where markup and visual hierarchy need to diverge.

---

## Getting Started

Link the `bloom.css` stylesheet in your layout head:

```html
<link rel="stylesheet" href="bloom.css">
```

---

*Coded by [RL-Noir](https://github.com/RL-Noir).*

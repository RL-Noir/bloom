# Changelog

## v0.2.0

### Breaking changes

- **`--intensity` → `--amp`.** The growth multiplier has been renamed, and the named aliases (`--intensity-subtle`, `--intensity-soft`, `--intensity-strong`, `--intensity-max`) have been removed. Use a raw numeric value on `--amp` instead (e.g. `--amp: 0.5`, `--amp: 2`).
- **`--vp-max` reduced from `120rem` to `90rem`** (1920px → 1440px). Fluid tokens now reach their ceiling sooner.
- **`.fluid-scope` no longer recalculates `--fluid` on itself.** It now only sets `container-type: inline-size`; the context switch happens on `.fluid-scope`'s direct children instead, since `cqi` units can't measure the element they're declared on. As a result, `.fluid-scope` must wrap at least one child element.
- **`--fluid` is now unitless** (`clamp(0, ..., 1)`) instead of rem-based (`clamp(0rem, ..., 1rem)`).
- **`--fs-h6` removed.** `h6`/`.h6` now reuses `--fs-body-lg`.
- Base and growth values were rebalanced across the type scale, not just renamed — desktop ceilings are mostly preserved, but the growth curve differs from v0.1.

### Added

- **Spacing system:** `--space-xs` through `--space-5xl` (9 tokens). Fluid spacing didn't exist in v0.1.
- **New typography tokens:** `--fs-label`, `--fs-caption`.
- **New utility classes:** `.text-label`, `.text-caption`.
- **New line-height token:** `--lh-cozy` (1.43), used by the new label/caption classes.
- Named context tokens `--viewport` (`100vw`) and `--container` (`100cqi`), referenced via `--fluid-context` instead of hardcoding `100vw` inline.

### Changed

- `.text-display` font-weight changed from `500` to `600`. Heading weights (h1–h6) unchanged at `500`.

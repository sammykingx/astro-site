# Custom Utilities Guide (`utilities.css`)

This document explains the `@utility` rules in `styles/utilities.css` and defines what stays identical versus what changes when cloning your starter template for a new project.

Keep the utility class names (`container-page`, `section-y`, `pt-safe`, `pb-safe`) and token references consistent across projects so `BaseLayout`, `@global/*`, `@ui/*`, and `@sections/*` stay reusable without rewriting layout classes.

---

## How Each Utility Works

### 1. `container-page`
Centers content up to `--container-page`, applies fluid horizontal gutters, and respects left/right device safe areas:

```css
@utility container-page {
  width: 100%;
  max-width: var(--container-page);
  margin-inline: auto;
  padding-left: max(var(--spacing-gutter), env(safe-area-inset-left, 0px));
  padding-right: max(var(--spacing-gutter), env(safe-area-inset-right, 0px));
}

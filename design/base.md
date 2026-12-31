# Base Styles Guide (`base.css`)

This document explains `styles/base.css` and defines what stays identical versus what changes when cloning your starter template for a new project.

All rules live inside `@layer base` so utility classes (such as `max-w-none`, `text-left`, or custom component classes) can override them predictably without specificity wars.

---

## How `base.css` Works

### Document & Viewport Behavior (`html`, `body`)
- **Scrolling & mobile toolbars:** `html` and `body` avoid fixed heights and `overflow: hidden` so the document scrolls naturally and mobile browser address/toolbars collapse as expected.
- **Viewport height:** `body` sets `min-height: 100vh` as a fallback and `min-height: 100dvh` so dynamic viewport height tracks visible space on modern mobile browsers.
- **Horizontal clipping:** `overflow-x: clip` on `body` prevents accidental horizontal overflow without breaking `position: sticky` inside child elements (unlike `overflow: hidden`).
- **Anchor offset:** `scroll-padding-top: calc(5rem + env(safe-area-inset-top, 0px))` offsets jump links (`#section`) below a fixed/sticky header and accounts for notched top safe areas.
- **Text scaling & tap highlight:** Disables automatic font inflation (`text-size-adjust: 100%`) and clears the default mobile tap flash (`-webkit-tap-highlight-color: transparent`).

### Typography Hierarchy (`h1`–`h4`, `p`)
- **Headings (`h1`–`h4`):** Use `--font-heading`, balanced line wrapping (`text-wrap: balance`), and safe word breaking (`overflow-wrap: break-word`).
  - `h1` maps to `--text-display` (and its `--line-height`, `--letter-spacing`, `--font-weight` sub-tokens).
  - `h2` maps to `--text-headline` and its sub-tokens.
  - `h3` maps to `--text-title` and its sub-tokens.
  - `h4` uses a fixed `1.25rem` size, `1.3` line-height, and `600` weight.
- **Paragraphs (`p`):** Constrained to `max-width: 70ch` for comfortable reading line length, with `text-wrap: pretty` to reduce orphan words.

### Accessibility & Motion (`:focus-visible`, `prefers-reduced-motion`)
- **Keyboard focus:** `:focus-visible` applies a `2px solid var(--color-primary)` outline with a `3px` offset for keyboard/assistive navigation without forcing outlines on every mouse click.
- **Reduced motion:** Under `@media (prefers-reduced-motion: reduce)`, animations and transitions collapse to `0.01ms` and smooth scrolling is disabled.

---

## What Needs to Change per Project

### Usually Keep Unchanged (Template Constants)
- `@layer base` wrapper and token references (`var(--color-surface)`, `var(--color-on-surface)`, `var(--font-sans)`, `var(--font-heading)`, `var(--text-display)`, `var(--text-headline)`, `var(--text-title)`, `var(--text-body)`, `var(--color-primary)`).
- `min-height: 100vh` + `min-height: 100dvh` on `body`.
- `overflow-x: clip` on `body` (avoid changing to `overflow: hidden` unless needed).
- `:focus-visible` and `@media (prefers-reduced-motion: reduce)` rules.

### Change When Project Requirements Differ
1. **`color-scheme` on `html`:** Change `light` to `dark` (or `light dark`) if the site is dark-themed so native scrollbars and form controls match the theme.
2. **`scroll-padding-top` on `html`:** Adjust `5rem` if your fixed/sticky header is taller or shorter than `80px` (`5rem`).
3. **`h4` sizing:** Update `font-size`, `line-height`, or `font-weight` if your design system needs a different `h4` scale (or move it to a `--text-subheading` token in `theme.css`).
4. **`p` max-width:** Adjust `70ch` (for example `65ch` or `75ch`, or override with a utility class on full-width/card copy) if a layout calls for narrower or wider default prose columns.
5. **Custom element defaults (rare):** Add only project-wide element resets that apply across every page—keep card, button, and section styles in `@ui/*` and `@sections/*`.

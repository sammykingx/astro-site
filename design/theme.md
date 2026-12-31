# Design System & Theme Guide (`theme.css`)

This document describes the `@theme` token structure used in `styles/theme.css` for Tailwind CSS v4. Keep the **token names and section structure identical across projects** so `BaseLayout`, `@global/*`, `@ui/*`, and `@sections/*` stay reusable; swap only the values for each new project.

## How `@theme` Works Here

Tokens defined inside `@theme` in Tailwind CSS v4 generate matching utility classes automatically, for example:
- `--color-*` -> `bg-*`, `text-*`, `border-*`
- `--font-*` -> `font-*`
- `--text-<name>` (+ `--text-<name>--line-height`, `--letter-spacing`, `--font-weight`) -> `text-<name>`
- `--radius-*` -> `rounded-*`
- `--shadow-*` -> `shadow-*`
- `--spacing-*` -> `p-*`, `px-*`, `py-*`, `m-*`, `gap-*`
- `--container-*` -> `max-w-*`
- `--animate-*` -> `animate-*`

---

## Token Sections

### 1. Surfaces (`/* Surfaces */`)

Controls background tiers, text/icon contrast on those surfaces, and border/divider tones.

| Token | Role | Typical Usage |
| :--- | :--- | :--- |
| `--color-surface` | Primary page/card canvas | Base background (`bg-surface`) |
| `--color-surface-low` | Subtle recessed surface | Soft alternating bands or light wells (`bg-surface-low`) |
| `--color-surface-mid` | Stronger neutral surface | Elevated cards, pills, or secondary surfaces (`bg-surface-mid`) |
| `--color-on-surface` | Primary ink on light surfaces | High-contrast body/heading text (`text-on-surface`) |
| `--color-on-surface-variant` | Secondary ink on light surfaces | Captions, metadata, helper copy (`text-on-surface-variant`) |
| `--color-outline` | Stronger border / focus / rule | Form borders, crisp dividers (`border-outline`) |
| `--color-outline-variant` | Subtle border / hairlines | Card borders, list/table dividers (`border-outline-variant`) |

**Template rule:** Update hex values per project, but keep contrast pairings between `surface*` and `on-surface*` intact.

### 2. Brand (`/* Brand */`)

Defines brand identity colors, hover/active states, container fills, and high-contrast foregrounds.

| Token | Role | Typical Usage |
| :--- | :--- | :--- |
| `--color-primary` | Main brand color | Primary buttons, key accents (`bg-primary`) |
| `--color-primary-hover` | Hover/active state for primary | Button/link hover (`hover:bg-primary-hover`) |
| `--color-on-primary` | Text/icon ink over `--color-primary` | Button labels (`text-on-primary`) |
| `--color-primary-container` | Soft brand tint fill | Badges, highlights, callout cards (`bg-primary-container`) |
| `--color-on-primary-container` | Ink over `--color-primary-container` | Text inside primary containers (`text-on-primary-container`) |
| `--color-accent` | Secondary highlight / attention accent | Badges, accents, emphasis markers (`text-accent` / `bg-accent`) |
| `--color-secondary` | Supporting brand color | Secondary actions or badges (`bg-secondary`) |
| `--color-on-secondary` | Ink over `--color-secondary` | Text on secondary fills (`text-on-secondary`) |
| `--color-secondary-container` | Soft secondary tint fill | Muted status/category pills (`bg-secondary-container`) |
| `--color-on-secondary-container` | Ink over `--color-secondary-container` | Text on secondary containers (`text-on-secondary-container`) |
| `--color-brand-dark` | Deep brand tone | Dark hero/footer bands or deep shadows (`bg-brand-dark`) |

**Template rule:** Swap all brand hex values per project while maintaining clear contrast between every fill and its `on-*` token.

### 3. Status (`/* Status */`)

Communicates semantic feedback states across forms, alerts, and UI status indicators.

| Token | Role | Typical Usage |
| :--- | :--- | :--- |
| `--color-error` | Error / destructive state fill or text | Validation errors, alerts (`text-error` / `bg-error`) |
| `--color-on-error` | Ink over `--color-error` | Text/icons inside error badges or buttons (`text-on-error`) |
| `--color-success` | Positive / confirmation state | Confirmation banners, valid states (`text-success` / `bg-success`) |
| `--color-on-success` | Ink over `--color-success` | Text/icons on success fills (`text-on-success`) |

**Template rule:** Keep `error` and `success` names unchanged; adjust hex values only if required for brand harmony and contrast.

### 4. Type (`/* Type */`)

Sets font families and the five-step type scale (`display`, `headline`, `title`, `body`, `label`), including line-height, letter-spacing, and font-weight sub-tokens.

| Token Group | Role | Typical Usage |
| :--- | :--- | :--- |
| `--font-sans` | Default UI/body font stack | Body copy and UI controls (`font-sans`) |
| `--font-heading` | Display/heading font stack | Headings and hero titles (`font-heading`) |
| `--text-display` (+ sub-tokens) | Largest hero headline scale | Main hero display text (`text-display`) |
| `--text-headline` (+ sub-tokens) | Section/page headline scale | Major section headers (`text-headline`) |
| `--text-title` (+ sub-tokens) | Subheading / card title scale | Card titles, subsections (`text-title`) |
| `--text-body` (+ sub-tokens) | Standard reading paragraph size | Prose and descriptions (`text-body`) |
| `--text-label` (+ sub-tokens) | Compact UI label / button / tag size | Buttons, form labels, nav links (`text-label`) |

**Template rule:** Replace font families and loaded font packages per project; keep all five scale names consistent.

### 5. Shape and Depth (`/* Shape and depth */`)

Standardizes border radii and elevation shadows across UI components and sections.

| Token | Role | Typical Usage |
| :--- | :--- | :--- |
| `--radius-sm` | Tight corner radius | Small badges, inputs, chips (`rounded-sm`) |
| `--radius-base` | Default corner radius | Standard controls/containers (`rounded-base`) |
| `--radius-md` | Medium corner radius | Cards, media blocks (`rounded-md`) |
| `--radius-lg` | Large corner radius | Feature cards, panels (`rounded-lg`) |
| `--radius-xl` | Extra-large corner radius | Prominent containers, hero frames (`rounded-xl`) |
| `--shadow-soft` | Subtle ambient elevation shadow | Floating cards, popovers (`shadow-soft`) |

**Template rule:** Tune `rem` radii and shadow values to match the project's visual style while keeping the token names intact.

### 6. Layout (`/* Layout */`)

Defines page width ceilings and responsive spacing rhythms.

| Token | Role | Typical Usage |
| :--- | :--- | :--- |
| `--container-page` | Max content/page container width | Outer container ceiling (`max-w-page` / layout CSS) |
| `--spacing-gutter` | Fluid horizontal side padding | Responsive left/right padding (`px-gutter`) |
| `--spacing-section` | Fluid vertical section spacing | Top/bottom spacing between sections (`py-section`) |

**Template rule:** Adjust `clamp(...)` and `rem` values per site density, keeping token names consistent across layouts and sections.

### 7. Motion (`/* Motion */`)

Centralizes easing curves and entrance animation definitions.

| Token | Role | Typical Usage |
| :--- | :--- | :--- |
| `--ease-calm` | Default smooth easing curve | Transitions and keyframe timing functions |
| `--animate-fade-up` | Upward + fade entrance animation | Section/element reveals (`animate-fade-up`) |
| `--animate-fade-in` | Opacity entrance animation | Overlays, modals, quick reveals (`animate-fade-in`) |

**Template rule:** Ensure `@keyframes fade-up` and `@keyframes fade-in` (along with `prefers-reduced-motion` handling) are present in your stylesheet so the animation tokens resolve cleanly.

---

## New Project Starter Checklist

1. Copy `theme.css` with all 7 section headers and token names unchanged.
2. Load the new project's fonts and update `--font-sans` and `--font-heading`.
3. Update `Surfaces`, `Brand`, and `Status` color values.
4. Adjust `Type`, `Shape and depth`, and `Layout` measurements for the project's proportions.
5. Keep components referencing these token names so structure stays uniform across projects.

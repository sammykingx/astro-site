---
version: alpha
name: "[Client Name]"
description: "[One line: what the business does and for whom]"

# CLIENT SKIN: replace per project
colors:
    primary: "#1F2A37"
    on-primary: "#FFFFFF"
    accent: "#A8432A"
    accent-hover: "#8C3521"
    on-accent: "#FFFFFF"
    surface: "#FAF8F5"
    surface-alt: "#FFFFFF"
    on-surface: "#1A1C1E"
    muted: "#5C636B"
    border: "#E3DED7"
    error: "#B3261E"
    on-error: "#FFFFFF"
    dark:
        surface: "#121416"
        surface-alt: "#1B1E22"
        on-surface: "#ECEAE6"
        muted: "#A5ABB3"
        border: "#30343A"
        accent: "#E08A6F"
        accent-hover: "#EBA18A"
        on-accent: "#1A1C1E"

# CLIENT SKIN: replace only fontFamily (Fraunces = headings, Inter = text)
typography:
  display:     { fontFamily: Fraunces, fontSize: 4rem, fontWeight: 600, lineHeight: 1.05, letterSpacing: -0.02em }
  headline-lg: { fontFamily: Fraunces, fontSize: 2.5rem, fontWeight: 600, lineHeight: 1.15, letterSpacing: -0.01em }
  headline-md: { fontFamily: Fraunces, fontSize: 1.75rem, fontWeight: 600, lineHeight: 1.25 }
  title:       { fontFamily: Inter,    fontSize: 1.25rem, fontWeight: 600, lineHeight: 1.4 }
  body-lg:     { fontFamily: Inter,    fontSize: 1.125rem, fontWeight: 400, lineHeight: 1.65 }
  body-md:     { fontFamily: Inter,    fontSize: 1rem, fontWeight: 400, lineHeight: 1.6 }
  label:       { fontFamily: Inter,    fontSize: 0.875rem, fontWeight: 600, lineHeight: 1.2, letterSpacing: 0.01em }
  caption:     { fontFamily: Inter,    fontSize: 0.8125rem, fontWeight: 400, lineHeight: 1.4 }

# STYLE PRESET: change only when creating a new preset
rounded:
  sm: 4px
  md: 8px
  lg: 16px
  full: 9999px

# Semantic names avoid clashing with Tailwind's max-w-md, w-lg and so on
spacing:
  stack: 16px
  card: 24px
  gutter: 24px
  section-mobile: 56px
  section: 96px
  page: 1200px

motion:
  state-change:  { duration: 120ms, timingFunction: ease-out }
  surface-enter: { duration: 250ms, timingFunction: "cubic-bezier(0.2, 0, 0, 1)" }
  surface-exit:  { duration: 160ms, timingFunction: "cubic-bezier(0.3, 0, 1, 1)" }

components:
  page:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
  header:
    backgroundColor: "{colors.surface-alt}"
    textColor: "{colors.on-surface}"
    height: 72px
  footer:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    height: 48px
    padding: 24px
  button-primary-hover:
    backgroundColor: "{colors.accent-hover}"
    textColor: "{colors.on-accent}"
  button-secondary:
    backgroundColor: "{colors.surface-alt}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    height: 48px
    padding: 24px
  card:
    backgroundColor: "{colors.surface-alt}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.lg}"
    padding: "{spacing.card}"
  input:
    backgroundColor: "{colors.surface-alt}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.sm}"
    height: 48px
    padding: 12px
  input-error-message:
    backgroundColor: "{colors.error}"
    textColor: "{colors.on-error}"
    typography: "{typography.caption}"
  helper-text:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.muted}"
    typography: "{typography.caption}"
  divider:
    backgroundColor: "{colors.border}"
    height: 1px
---

## Overview

**Business:** [What they sell or do, and where]
**Audience:** [Who visits, on what device, and what they need]
**Primary goal:** [The one action: book, buy, call, enquire]
**Personality:** [Three adjectives, e.g. calm, credible, warm]
**Not:** [What it must never feel like]

**Style preset:** Editorial Calm. Generous space, serif headings, one accent, little decoration.

When a rule is missing, choose the option that makes the primary goal clearer.

## Colors

- `primary`: brand anchor for the footer, secondary button text and strong headings.
- `accent`: the primary action and text links only. `accent-hover` is its hover state.
- `surface`: page background. `surface-alt`: header, cards and inputs.
- `on-surface`: body text. `muted`: helper and secondary text.
- `border`: dividers and card or input outlines.
- `error`: validation and destructive states only.

Every background uses its matching `on-` colour for text.

## Typography

The heading family carries `display` and `headline-*`. The text family carries everything else.

- One `display` or `h1` per page. Keep heading levels in order.
- Token sizes are desktop maximums. Scale down fluidly with `clamp()`: `display` to 2.5rem, `headline-lg` to 1.875rem.
- Body copy stays between 45 and 75 characters per line.
- Load only the weights listed in the tokens, with a system fallback.

## Layout

- Content sits in a centred container of width `page`, with `gutter` side padding.
- Sections are separated by `section` on desktop and `section-mobile` on small screens.
- 12 columns on desktop, 1 on mobile. Design mobile first.
- Use `stack` between related elements. Space groups before adding boxes.
- Touch targets are at least 44px.

## Elevation & Depth

Flat by default. Separate layers with `surface-alt` and a 1px `border`. One soft shadow is allowed on floating elements only (menu, dialog, floating header).

## Shapes

`sm` for form inputs, `md` for buttons, `lg` for cards and images, `full` for pills and avatars.

## Motion & Micro-interaction

Slow, smooth and restrained. Motion guides the eye and never delays reading.

- Hero: headline lines rise and fade in once. 1s, `power3.out`, 0.1s stagger.
- Sections: reveal once on scroll. 0.8s, 24px rise.
- Images: slow scale from 1.08 to 1. Light parallax on one image per page at most.
- Hover and menus: use the `state-change` and `surface-*` tokens.
- No scroll-jacking, looping effects or animated body text.
- Reduced motion: show everything in its final state.
- Content stays visible if JavaScript fails.

## Voice & Content Strategy

- **Tone:** [Two or three adjectives, with one example sentence]
- **Terminology:** [Words the client uses; words to avoid]
- **Capitalisation:** Sentence case everywhere.
- **Buttons:** Verb plus outcome, such as "Book a visit". Never "Submit".
- **Errors:** Say what went wrong and how to fix it.
- **Empty and loading states:** Say what belongs there. Images use a skeleton shimmer.
- **Proof:** Never invent testimonials, figures, awards or client logos.

## Components

- **Buttons:** one primary per view. Secondary has a 1px `border` outline.
- **Header:** logo, navigation and one action. Collapses to a menu overlay on mobile.
- **Hero:** one headline, one supporting line, one primary action.
- **Cards:** `border` outline, no shadow. Make the whole card clickable if it has one destination.
- **Inputs:** visible label above the field, never placeholder only. Errors appear below.
- **States:** every interactive element has hover, visible focus (2px `accent` outline, 2px offset) and disabled states. Forms also need loading and success.
- **Footer:** contact details, key links and legal.

## Do's and Don'ts

- Do use tokens. Don't hardcode colours, fonts or radii.
- Do keep text contrast at WCAG AA (4.5:1) or better.
- Do write meaningful alt text and keep the page usable by keyboard.
- Don't use `accent` as decoration.
- Don't add new colours, type levels or radii without adding them here first.
- Don't copy a reference site's logo, imagery, copy or distinctive brand look.
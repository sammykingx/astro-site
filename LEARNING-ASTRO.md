# Learning Astro

A living field guide and reference log as I learn **Astro** starting from its core building blocks and growing into routing, content, islands, and deployment.

> **How I use this README:** Check off concepts as I build with them, add quick "Gotchas & Notes" under each section, and link back to official docs or small practice snippets.

---

## Roadmap & Progress Tracker

- [ ] **0. Mental Model & Building Blocks** (Islands, `.astro` anatomy, project folders)
- [ ] **1. Layouts, Props, Slots & Fragments** (Base layouts, named slots, fallback/slot helpers, nested layouts)
- [ ] **2. Routing & Pages** (File-based routing, dynamic routes, pagination)
- [ ] **3. Styling & Assets** (Scoped styles, global CSS, `astro:assets`)
- [ ] **4. Content Collections & Markdown/MDX** (Schemas, frontmatter, rendering content)
- [ ] **5. UI Frameworks & Client Directives** (React/Vue/Svelte islands, `client:*` hydration)
- [ ] **6. Data Fetching, Middleware & Rendering Modes** (Static vs. server/hybrid, endpoints)

---

## 0. Building Blocks (Start Here)

Before diving deep into layouts, it helps to be clear on what makes an Astro project tick:

- **Zero-JS-by-Default & Islands Architecture:** Astro renders components to HTML at build/request time and ships zero client JavaScript unless a component explicitly opts in via `client:*` directive.
  - **Client Islands (`client:*`):** UI framework components (React, Vue, Svelte, etc.) that hydrate in the browser. *Use case:* interactive UI (modals, filters, carts, tabs) inside a mostly static page.
  - **Server Islands (`server:defer`):** `.astro` components that load after the main page shell by rendering on demand on the server (needs a server adapter). *Use case:* personalized or fresh per-user data (user avatar, live stock/price) without breaking caching on the rest of the page.
- **`.astro` Component Anatomy:** Every `.astro` file has two main sections:
  - **Component Script (`---` frontmatter):** Runs at build/server time; great for imports, `Astro.props`, data fetching, and helper logic.
  - **Component Template:** HTML + JSX-like expressions (`{...}`) that define the output.
- **Key Folders:**
  - `src/pages/` — File-based routes (`.astro`, `.md`, `.mdx` files become pages).
  - `src/layouts/` — Shared page shells and structural wrappers (or prefixed with `_` if colocated elsewhere).
  - `src/components/` — Reusable UI pieces (headers, cards, buttons, framework components).

---

## 1. Layouts, Props, Slots & Fragments

In Astro, **a layout is just an `.astro` component**, there is no special magic keyword that makes a file a layout. Usually, a layout provides the outer document shell (`<html>`, `<head>`, global styles/nav/footer) and a `<slot />` is where page content gets injected.

### Core Concepts to Master

1. **Base Layout (`BaseLayout.astro`)**
   * Holds shared HTML document boilerplate (`<!doctype html>`, `<html>`, `<head>`, `<body>`), meta tags, global styles, and shared chrome like `<Header />` and `<Footer />`.
   * Keeps individual pages focused on their own content rather than repeating shell markup.

2. **Props & TypeScript (`Astro.props` & `interface Props`)**
   * Pass per-page metadata from a page into a layout—such as `title`, `description`, or `ogImage`.
   * Define `interface Props` inside the frontmatter (`---`) for editor autocomplete and type checking, and set sensible default values when destructuring `Astro.props`.

3. **Default Slot (`<slot />`)**
   * Marks where child content passed between `<BaseLayout>...</BaseLayout>` is rendered.

4. **Named Slots (`<slot name="..." />` & `slot="..."`)**
   * Lets a layout expose multiple insertion points (for example, `slot="head"`, `slot="sidebar"`, or `slot="footer-extra"`).
   * Child elements inside a layout must be **immediate children** of the layout component to target a named slot via `slot="name"`.

5. **Slot Fallback Content & Slot Utilities**
   * **Fallback content:** Anything placed *inside* `<slot>Fallback text</slot>` renders only when no matching content is passed to that slot.
   * **`Astro.slots.has("name")`:** Useful in layout logic when you only want to render a wrapper element (like an `<aside>` box) if a caller actually supplied content for that slot.
   * **`Astro.slots.render("name")`:** Asynchronously renders slot contents when you need to inspect or transform the resulting HTML string.

6. **Fragments (`<Fragment>` / `<>`)**
   * Groups multiple sibling elements without adding an extra `<div>` or wrapper node to the DOM.
   * Especially handy when passing multiple elements into a named slot (`<Fragment slot="sidebar">...</Fragment>`).

7. **Multiple & Nested Layouts**
   * Instead of stuffing every possible variation into one giant layout, create focused layouts (e.g., `BaseLayout.astro`, `BlogPostLayout.astro`, `DocsLayout.astro`, `MinimalLayout.astro`).
   * **Nested layouts:** `BlogPostLayout.astro` can wrap `BaseLayout.astro`, adding article headers/metadata while forwarding `title` and `<slot />` up to the base shell.

8. **Markdown & MDX Layouts**
   * Standalone `.md` pages in `src/pages/` can reference a layout via `layout: "../layouts/BlogPostLayout.astro"` in frontmatter and receive `frontmatter`, `headings`, `file`, and `url` via `Astro.props` (typed with `MarkdownLayoutProps`).
   * In `.mdx` files, importing and rendering the layout component directly gives you full control over props and JSX.

### Quick Reference Example

```astro
---
// src/layouts/BaseLayout.astro
interface Props {
  title: string;
  description?: string;
}

const { title, description = "Default site description" } = Astro.props;
const hasSidebar = Astro.slots.has("sidebar");
---

<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content={description} />
    <title>{title}</title>
    <slot name="head" />
  </head>
  <body>
    <header><!-- Nav --></header>

    <main>
      <slot />
    </main>

    {hasSidebar && (
      <aside>
        <slot name="sidebar" />
      </aside>
    )}

    <footer>
      <slot name="footer">
        <p>Default footer note</p>
      </slot>
    </footer>
  </body>
</html>
```
## Last stop
 - [starking template](https://sarking.galleycms.com/about/)
 - [Build a blog](https://docs.astro.build/en/tutorial/3-components/1/)
 - [Kai's Portfolio theme for store](https://kais-astro.flowmance.com/)
 - [Tcc template site](https://lowfield.galleycms.com/)
 
## Key concepts
- [Template directives reference](https://docs.astro.build/en/reference/directives-reference/)
- [Template expressions reference](https://docs.astro.build/en/reference/astro-syntax/)
- [Components](https://docs.astro.build/en/basics/astro-components/)
- [Layouts](https://docs.astro.build/en/basics/layouts/)

## Top URL-to-DESIGN.md Generators
- [DesignSystems.one (Website → design.md)](https://www.designsystems.one/tools/website-to-design-md): Parses a URL's stylesheets and CSS custom properties into a design.md reference, W3C design tokens JSON, and a Tailwind v4 @theme block that maps directly to your `src/styles/theme.css`.
- [Microlink DESIGN.md Generator](https://microlink.io/tools/design-md): Opens the target site in a real headless browser to inspect computed styles (colors, type scale, spacing, shadows, and component states) across light or dark mode with no sign-up required.
- [Context.dev DESIGN.md Generator](https://www.context.dev/free-tools/design-md-generator): Extracts colors, typography styles, component specs, border radii, and spacing scales into a clean DESIGN.md with copy-paste prompts for Cursor, Claude Code, or Codex.
- [MiroMiro DESIGN.md Generator](https://miromiro.app/api/design-md-generator): Generates linter-compliant DESIGN.md files from live URLs and also offers a Chrome extension if you want to extract pages behind a login wall.
- [DesignMD.me](https://designmd.me/): Extracts multi-page design systems into DESIGN.md and lets you interactively remix or swap color palettes in a live preview editor before exporting
# Project Structure & Architecture

This template uses plain JavaScript across `.astro` frontmatter and `.js` modules (no TypeScript interfaces or `.d.ts` files required). It is built to start fast: your base template keeps the full structure below, while each new project keeps what it needs and prunes what it does not.

## Folder Tree

```sh
astro-app/
├── public/                       # Static files served as-is (favicon, fonts, manifest)
├── docs/
│   ├── architecture.md
│   ├── design.md
│   └── ...
|
├── src/
│   ├── env.d.ts                  # Type checking for custom global types or type import.meta.env
│   ├── constants.ts              # holds site identity (name, nav links) that layouts and components all read
│   ├── assets/                   # Vite-processed images, SVGs, and media
│   │   ├── images/
│   │   ├── svg/
|   |   └── ...
|   |
│   ├── loaders/                  # Typescript data builders
│   │   ├── global/               # 
|   │   │   ├── header.ts
|   │   │   ├── footer.ts
|   │   │   └── ...
|   |   └── ...
|   |
│   ├── components/
│   │   ├── ui/                   # Small, reusable primitives (Button, Modal, Dropdown)
│   │   ├── global/               # Persistent chrome (Navbar, Footer, Sidebar)
│   │   ├── sections/             # Swappable page blocks (Hero, FeaturesGrid, FAQ, CTA)
│   │   └── features/             # app-like, stateful, or backend-connected modules (AuthForm, DataTable)
|   |
│   ├── layouts/                  # HTML document shells (BaseLayout, AuthLayout)
|   |   ├── BaseLayout.astro          # <html>, <head>, global CSS, <Toast />
|   |   ├── MarketingLayout.astro     # Public Navbar + Footer (Home, About, Pricing, Blog Index)
|   │   |   └── BlogPostLayout.astro  # Wraps MarketingLayout: Article header, reading width, author bio
|   |   ├── ProseLayout.astro         # Legal & Docs (narrow text + sidebar TOC, no blog metadata)
|   |   ├── AppLayout.astro           # Authenticated Dashboard
|   |   └── StatusLayout.astro        # 404, 500, Payment Complete, Email Verified
|   |
│   ├── lib/                      # Core JS utilities, API clients & 3rd-party setups
│   │   ├── api/                  # Fetch helpers/clients for Django/FastAPI/Go
│   │   ├── alpine/               # Alpine.js stores, directives & Alpine.data()
│   │   │   └── index.ts          # Astro Alpine entrypoint
│   │   ├── gsap/                 # GSAP registration & reusable animation presets
│   │   │   ├── index.ts          # Registers ScrollTrigger, Flip, etc. once
│   │   │   └── animations.ts     # Reusable timelines (fadeUp, staggerCards)
│   │   └── utils/                # Pure JS helpers (formatters, class mergers)
│   ├── pages/                    # File-based routes (index.astro, about.astro, 404.astro, 500.astro,etc.)
│   └── styles/                   # Modular CSS architecture
│       ├── app.css               # Main entry point importing the partials below
│       ├── base.css              # Fonts, darkmode setup, etc
│       ├── theme.css             # Tailwind v4 @theme variables (colors, fonts, spacing)
│       ├── keyframes.css         # Custom @keyframes and animation definitions
│       └── components.css        # Reusable multi-utility classes (@layer components)
│       └── utilities.css         # Reusable utility classes (@layer utilities)
├── AGENTS.mjs
├── README.md
├── package.json
├── tsconfig.json
└── package-lock.json
```

## Detailed Folder & File Responsibilities
1. ``public/`` — Static Pass-Through Assets

Holds files that must be copied as-is into the final build output without bundling or filename hashing. Put ``favicon.ico``, ``robots.txt``, ``site.webmanifest``, Open Graph images with fixed paths, or static font files here. Do not use it for images you want Astro/Vite to optimize or transform.

2. ``src/env.d.ts`` — Typescript IntelliSense

In an Astro app, **src/env.d.ts** is the ambient TypeScript declaration file that gives your project autocomplete and type checking for custom global types and import.meta.env variables.
- [Astro Docs on env.d.ts](https://docs.astro.build/en/guides/environment-variables/#intellisense-for-typescript)
- [Type safe env variables](https://docs.astro.build/en/guides/environment-variables/#type-safe-environment-variables)

```ts
// Define the variable schema
import { defineConfig, envField } from "astro/config";

export default defineConfig({
  env: {
    schema: {
      API_URL: envField.string({ context: "client", access: "public", optional: true }),
      PORT: envField.number({ context: "server", access: "public", default: 4321 }),
      API_SECRET: envField.string({ context: "server", access: "secret" }),
    }
  }
})

// Use variables from your schema
import { API_URL } from "astro:env/client";
import { API_SECRET } from "astro:env/server";

const data = await fetch(`${API_URL}/users`, {
  method: "GET",
  headers: {
    "Content-Type": "application/json",
    "Authorization": `Bearer ${API_SECRET}`
  },
})

```

3. ``src/assets/`` — Bundled & Processed Media

Holds images, SVGs, and media files imported inside .astro components or .js modules. Keeping media here lets Astro and Vite optimize, resize, inline, or bundle assets cleanly as part of the build pipeline.

4. ``src/components/ui/`` — Reusable UI Primitives

Holds small, presentation-focused building blocks (``Button.astro``, ``Badge.astro``, ``Modal.astro``, ``Dropdown.astro``). Components here should stay reusable across projects, accept ``props/slots`` cleanly, and avoid hardcoding specific page sections or backend API logic.

4. ``src/components/global/`` — Persistent Structural Chrome

Holds recurring structural frames around pages (``Navbar.astro``, ``Footer.astro``, ``Sidebar.astro``). Use this folder for navigation bars, footers, and sidebars that frame routes consistently.

5. ``src/components/sections/`` — Swappable Page Blocks

Holds self-contained horizontal bands or content blocks (``Hero.astro``, ``FeaturesGrid.astro``, ``FAQ.astro``, ``CTA.astro``, ``Testimonials.astro``). Use this folder so you can assemble landing pages, about pages, and marketing routes quickly by picking and combining blocks.

6. ``src/components/features/`` — Stateful, Interactive & API-Connected Modules

Holds app-like or logic-heavy modules (``AuthForm.astro``, ``DataTable.astro``, ``SearchFilter.astro``, ``PricingCalculator.astro``) that manage interactive state, user workflows, or requests to external backends. If a site is purely static marketing or static content with no interactive app modules, prune this folder.

7. ``src/layouts/`` — Top-Level HTML Document Shells

Holds outer HTML wrappers (``BaseLayout.astro``, ``AuthLayout.astro``) that define ``<html>``, ``<head>``, shared CSS/script hooks, and ``<slot />``. Pages wrap themselves in a layout so document structure is defined in one place.

8. ``src/lib/`` — Shared JavaScript Modules & Third-Party Setups

Holds non-component JavaScript code—API clients, animation setups, state/UI helpers, and pure utilities so components stay clean and easy to read.

9. ``src/lib/api/`` — Backend Fetch Wrappers & Clients

Holds plain JavaScript request helpers and endpoint functions for external backends (such as Django, FastAPI, or Go). Keep request headers, base URL handling, and response parsing centralized here instead of scattering fetch() calls across components.

10. ``src/lib/alpine/`` — Alpine.js Setup, Stores & Data Components

Holds ``Alpine.js`` integration code (index.js entrypoint plus global stores, custom directives, or ``Alpine.data()`` definitions). Keep client-side reactive definitions structured here rather than duplicating inline logic across templates.

11. ``src/lib/gsap/`` — GSAP Plugin Registration & Animation Presets

Holds centralized GSAP setup (``index.js`` registering plugins like ``ScrollTrigger`` or ``Flip`` once) and reusable motion presets (``animations.js`` with helpers like fadeUp or staggerCards). This avoids duplicate plugin registrations and keeps motion behavior consistent across sections.

12. ``src/lib/utils/`` — Pure Utility Functions

Holds small, reusable, side-effect-free JavaScript helpers (such as date formatters, currency/number formatters, slug helpers, or class-name helpers) that can be imported anywhere.

13. ``src/pages/`` — File-Based Routes & Page Assembly

Holds ``.astro`` files (and endpoints) that map directly to URLs (``src/pages/index.astro`` for ``/``, ``src/pages/about.astro`` for ``/about``). Pages compose layouts, sections, and features for a specific route.

14. ``src/styles/`` — Modular Stylesheet Architecture
Holds the CSS entrypoints and partials:
    - ``src/styles/global.css``: Main stylesheet entrypoint that imports the partials below.
    - ``src/styles/theme.css``: Tailwind v4 @theme tokens (colors, fonts, spacing, radii, breakpoints).- ``src/styles/keyframes.css``: Reusable @keyframes animation definitions.
    - ``src/styles/components.css``: Multi-utility or component-level CSS classes defined inside @layer components.

15. ``astro.config.mjs``, ``package.json`` & ``package-lock.json`` — Config & Dependencies

    - ``astro.config.mjs``: Configures Astro integrations, output/adapter settings, and any custom vite options.
    - ``package.json``: Declares scripts and dependencies (updated to latest versions per project).
    - ``package-lock.json``: Records exact installed dependency versions for reproducible installs.

## Blog Site Project Structure
When adapting this template for a blog, keep the same ``layout/section/style`` foundation, add ``src/content/`` and ``src/content.config.js`` for articles and frontmatter schemas, and only keep ``features/`` or ``lib/api/`` if the blog has interactive widgets (like client-side search/filters, comments, or external API calls).

```sh
astro-blog/
├── public/                       # Static files served as-is (favicon, og-image, manifest)
├── src/
│   ├── assets/                   # Post cover images, inline SVGs, and media
│   ├── components/
│   │   ├── ui/                   # Reusable primitives (Button, TagBadge, ShareLink)
│   │   ├── layout/               # Persistent chrome (Navbar, Footer)
│   │   ├── sections/             # Page & article blocks (Hero, PostGrid, PostHeader, AuthorBio, NewsletterCTA)
│   │   └── features/             # Optional interactive modules (SearchFilter, CommentBox)
│   ├── content/
│   │   └── blog/                 # Markdown (.md) and MDX (.mdx) blog posts
│   │       ├── first-post.md
│   │       └── second-post.mdx
│   ├── layouts/
│   │   ├── BaseLayout.astro      # Main site HTML shell
│   │   └── PostLayout.astro      # Article reading layout (title, date, tags, prose container)
│   ├── lib/
│   │   ├── api/                  # Optional: external CMS/newsletter/comment API helpers
│   │   ├── alpine/               # Optional: mobile menu, search drawer, interactive UI state
│   │   │   └── index.js
│   │   ├── gsap/                 # Optional: subtle entrance/scroll animations
│   │   │   ├── index.js
│   │   │   └── animations.js
│   │   └── utils/                # Date formatting, reading time, sorting/filtering helpers
│   ├── pages/
│   │   ├── index.astro           # Home page (featured posts + landing sections)
│   │   └── blog/
│   │       ├── index.astro       # Main blog archive listing posts
│   │       └── [slug].astro      # Dynamic route rendering each post from the blog collection
│   ├── styles/
│   │   ├── global.css
│   │   ├── theme.css
│   │   ├── keyframes.css
│   │   └── components.css
│   └── content.config.js         # Plain-JS content collection definitions & Zod frontmatter schema
├── astro.config.mjs
├── package.json
└── package-lock.json
```

### Blog-Specific Additions & Adjustments
- **``src/content/blog/``** & **``src/content.config.js``**: Store articles as ``.md`` or ``.mdx`` files in ``src/content/blog/``, and define the collection and frontmatter schema in ``src/content.config.js`` using plain JavaScript.

- **``src/layouts/PostLayout.astro``**: Wraps individual articles with publication metadata, tags, and consistent typography while inheriting from BaseLayout.astro.

- **``src/components/sections/``** vs. **``src/components/features/``**: Put reusable display blocks like ``PostGrid.astro``, ``PostHeader.astro``, and ``AuthorBio.astro`` in ``sections/``. Put interactive/stateful elements like a live tag/text filter or comment widget in ``features/`` or delete ``features/`` if the blog is static content.

- **``src/pages/blog/index.astro``** & **``src/pages/blog/[slug].astro``**: Query posts for the archive listing and generate individual post pages dynamically.

## Quick Pruning Checklist per Project
- No backend/API calls: Remove ``src/lib/api/``.

- No app-like or interactive feature widgets: Remove ``src/components/features/``.

- No GSAP animations needed: Remove ``src/lib/gsap/``.

- No Alpine.js interactivity needed: Remove ``src/lib/alpine/``.

- Not a blog/content-collection site: Remove ``src/content/`` and ``src/content.config.js``.

- Extra layout shell unused: Remove unused files in ``src/layouts/`` (such as ``AuthLayout.astro`` or ``PostLayout.astro``).

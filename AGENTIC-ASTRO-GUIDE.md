# Agentic Coding Architecture for Astro (Anti-Slop Blueprint)

A three-layer Markdown system (`AGENTS.md`, `DESIGN.md`, and `SKILL.md`) that keeps AI coding agents (Claude Code, Cursor, Codex, Copilot, Windsurf) from generating bloated JavaScript or generic "AI slop" designs.

---

## 1. Recommended Project Structure

Place these files in your Astro repository so any AI coding agent automatically discovers them:

```text
my-astro-site/
├── AGENTS.md                        # Engineering guardrails, Astro rules & CLI commands
├── CLAUDE.md                        # Contains "@AGENTS.md" (shares single source of truth)
├── DESIGN.md                        # Design tokens (colors, fonts, spacing) + visual "Don'ts"
├── .agents/
│   └── skills/
│       └── astro-component/
│           └── SKILL.md             # On-demand checklist for building clean Astro UI
└── src/
    └── components/
        └── ui/                      # Reusable primitives the agent must use first
```

---

## 2. File Templates (Copy & Paste)

### File A: `AGENTS.md` (Root Directory)
*Stewarded by the Agentic AI Foundation under the Linux Foundation. Keep under 100 lines to preserve context window efficiency.*
- Stack & Commands: Explicitly state your Astro version, styling tool (e.g., Tailwind v4 or CSS Variables), plain JavaScript preference, and exact build/check commands (npm run build, npx astro check).
  - **[How I Write My AGENTS.md Files - Best Practices](https://www.youtube.com/watch?v=6w88NVf2_lY&t=790s)**

- Astro Architecture Rules: Force the agent to default to static .astro components with zero client-side JavaScript. Ban heavy UI frameworks unless explicitly requested, and specify when interactive islands (client:visible vs client:load) are allowed.
  - **[Improve your AI code output with AGENTS.md (+ my best tips)](https://www.builder.io/blog/agents-md)**

- Hard "Don'ts": List things that immediately fail review—such as "Never install new npm packages without asking", "Never invent new CSS variables or raw hex codes", and "Never leave placeholder comments like // TODO or AI-explanatory comments."

- Tool Compatibility Symlink: If you use Claude Code alongside other editors, create a CLAUDE.md file containing a single line (@AGENTS.md) so both tools share one source of truth.

```markdown
# Project Engineering Rules

## Tech Stack
- **Framework:** Astro (Static-first architecture)
- **Language:** Standard JavaScript (`.js` / `.mjs`) and `.astro` components. Do NOT write TypeScript types or interfaces unless explicitly requested.
- **Styling:** Tailwind CSS (or CSS Custom Properties defined in `DESIGN.md`).

## CLI Commands
- Install dependencies: `npm install`
- Start dev server: `npm run dev`
- Production build check: `npm run build`
- Validate Astro diagnostics: `npx astro check`

## Astro Architecture Rules
1. **Zero-JS Default:** Build all UI as static `.astro` components. Never install React, Vue, or Svelte unless explicitly asked.
2. **Client Hydration:** Only use `<script>` tags or `client:visible` when interactivity cannot be achieved with pure HTML/CSS. Never use `client:load` without justification.
3. **Reuse Primitives:** Always check `src/components/ui/` before creating a new button, card, or form input.
4. **Latest APIs:** Check the Astro Docs MCP server (`https://mcp.docs.astro.build/mcp`) before using unfamiliar APIs. Do not use deprecated APIs like `Astro.glob()`.

## Hard Boundaries (NEVER Do These)
- NEVER install new npm packages without asking for permission first.
- NEVER invent arbitrary hex color codes or magic pixel values outside `DESIGN.md`.
- NEVER leave placeholder comments (`// TODO`, `// rest of code here`) or conversational AI comments.
- ALWAYS read `DESIGN.md` before creating or modifying any visual component or layout.
```

---

### File B: `CLAUDE.md` (Root Directory — Optional)
*If you use Claude Code alongside Cursor/Codex, add this single line so you don't maintain duplicate rules.*

```markdown
@AGENTS.md
```

---

### File C: `DESIGN.md` (Root Directory) - The Anti-Slop Visual Contract
*Based on Google Labs' open `DESIGN.md` specification. Combines machine-readable tokens with strict aesthetic rules to eliminate generic AI UI clichés.*

Introduced by Google Labs as an open specification for generative UI, DESIGN.md sits in your root folder and acts as your design system's single source of truth. Without it, agents fall back on generic training defaults. Split it into two parts:

- **Machine-Readable Tokens (Top YAML)**: Define your exact color palette, typography scale, spacing increments (e.g., 4px base), border radii, and shadow rules.

- **Aesthetic Philosophy & Visual "Don'ts" (Bottom Markdown)**: Describe the vibe in plain language (e.g., "Editorial, high-contrast, Swiss-grid layout using crisp 1px borders instead of drop shadows"). Explicitly ban AI clichés: "No purple/blue gradients, no floating glassmorphism cards, no generic SaaS hero mockups, and sentence-case buttons only."
  - [Fixing Visual AI Slop with Front-End Design Skills for AI Coding Agents](https://www.youtube.com/watch?v=j_ghsM_4MZY&t=390s)
  - [Essential Markdown Files Your Coding Agent Actually Needs](https://pub.towardsai.net/essential-markdown-files-your-coding-agent-actually-needs-f81ef94fe77c)
  - [Scaling agentic coding practices across your team](https://www.youtube.com/watch?v=TiH2E2mPZIk)

```markdown
---
colors:
  background: "#FAFAFA"
  surface: "#FFFFFF"
  textPrimary: "#111827"
  textSecondary: "#4B5563"
  primary: "#0F172A"
  accent: "#D97706"
  border: "#E5E7EB"
typography:
  fontHeading: "Plus Jakarta Sans, sans-serif"
  fontBody: "Inter, sans-serif"
  fontMono: "JetBrains Mono, monospace"
spacing:
  base: "4px"
  sectionPadding: "80px"
  cardPadding: "24px"
radii:
  sm: "4px"
  md: "8px"
  full: "9999px"
---

# Visual Design System & Anti-Slop Rules

## Aesthetic Direction
- **Style:** Clean, editorial, Swiss-inspired layout with high contrast and generous whitespace.
- **Depth:** Use crisp `1px solid` borders (`colors.border`) instead of heavy drop shadows.
- **Hierarchy:** Establish hierarchy through typography scale and whitespace, not colorful boxes.

## Explicit Visual "Don'ts" (Anti-Slop Checklist)
1. **NO AI Gradients:** Never use purple-to-blue, neon, or multi-stop mesh gradients on backgrounds or text.
2. **NO Glassmorphism:** Avoid `backdrop-blur` translucent floating cards unless building a sticky top navigation bar.
3. **NO Repetitive Bento/Card Grids:** Vary section layouts (e.g., asymmetric split sections, typographic lists, comparison tables) instead of putting every feature inside identical 3-column rounded cards.
4. **NO Emoji Decoration:** Do not use emojis as bullet points or feature icons; use clean SVG icons (e.g., Lucide).
5. **Button Copy:** Use clear, sentence-case action verbs (e.g., `"Create account"`, `"View pricing"`). Avoid generic hype copy like `"Unleash your potential"` or `"Revolutionize your workflow"`.
6. **Accessibility:** Ensure all text/background pairings meet a minimum **4.5:1 WCAG AA** contrast ratio.
```

---

### File D: `.agents/skills/astro-component/SKILL.md`
*Follows the open Agent Skills specification using progressive disclosure—agents only load this when building UI components.*

Instead of stuffing every instruction into AGENTS.md, use progressive disclosure by placing modular SKILL.md files inside .agents/skills/ (or .claude/skills/ / .cursor/skills/). Agents only load these when performing a matching task:

- **Component Creation Skill (.agents/skills/astro-component/SKILL.md)**: A step-by-step checklist for building new Astro components—requiring responsive mobile-first layouts, semantic HTML (<article>, <nav>, <section>), keyboard accessibility, and referencing your existing primitives in src/components/ui/ instead of reinventing buttons or cards.

- **Community Anti-Slop Skills**: You can install pre-built open-source design skills via CLI (such as Anthropic's frontend-design or the anti-slop skill suite via npx skills add) that automatically audit contrast, typography, and layout clichés before the agent finishes a task.
  -[How to Write an AGENTS.md File for Design Projects](https://griffinwooldridge.com/blog/agents-md-for-design-projects)
  - [anti-slop Github repo](https://github.com/miqdadbadjuber/anti-slop)

```markdown
---
name: astro-component
description: Build clean, accessible, zero-JS Astro UI components aligned with DESIGN.md. Use whenever creating or refactoring .astro components or page sections.
---

# Astro Component Creation Checklist

When building or editing an `.astro` component, follow these exact steps:

1. **Check Existing Primitives:** Inspect `src/components/ui/` first to reuse existing buttons, badges, or containers.
2. **Semantic HTML:** Use proper landmarks (`<section>`, `<article>`, `<nav>`, `<header>`, `<footer>`) instead of nested `<div>` wrappers.
3. **Token Enforcement:** Map all colors, fonts, spacing, and border radii strictly to values in `DESIGN.md`.
4. **Mobile-First Responsiveness:** Write base styles for mobile (`375px`) first, scaling up cleanly to tablet (`768px`) and desktop (`1280px`).
5. **Zero-JS Interactivity:** Prefer native HTML elements (`<details>/<summary>`, `<dialog>`, CSS `:focus-within`) before adding a `<script>` tag.
6. **Verify Build:** Run `npm run build` after creating the component to confirm zero syntax or asset errors.
```

---

## 3. Official Reference Links & Tools

### Open Standards & Specifications
- **[AGENTS.md Official Site](https://agents.md/):** Official documentation, examples, and supported coding tools for `AGENTS.md` (stewarded by the Agentic AI Foundation).
- **[Google Labs `DESIGN.md` Specification](https://github.com/google-labs-code/design.md):** Official GitHub repository and CLI linter (`npx @google/design.md lint DESIGN.md`) to validate contrast ratios and design tokens automatically.
- **[Google Stitch `DESIGN.md` Docs](https://stitch.google.com/docs/design-md/specification):** Guide on structuring design systems so generative UI tools follow exact visual rules.
- **[Agent Skills (`SKILL.md`) Specification](https://agentskills.io/specification):** Open standard for modular, progressive-disclosure skill folders across Claude Code, Codex, and Cursor.
- **[Anthropic Official Skills Repository](https://github.com/anthropics/skills):** Open-source library of pre-built `SKILL.md` templates (including frontend design and document workflows).

### Astro AI Tooling
- **[Official Astro Guide: Building with AI Tools](https://docs.astro.build/en/guides/build-with-ai/):** Official instructions for connecting the **Astro Docs MCP Server** (`https://mcp.docs.astro.build/mcp`) so your coding agent always queries up-to-date Astro documentation.

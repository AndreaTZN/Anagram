# Anagram — Studio website

Design studio website for **Anagram**, a creative branding studio.

## Design reference

- Read [design.md](.agents/design.md) before creating or changing visual UI. It documents the site's existing typography, colors, layout, component states, and motion conventions.

## Local servers and browser testing

- Do not start a development, production, or preview server (for example, `npm run dev`, `npm run start`, or equivalent commands). The user manages the server.
- Before testing in Chrome, ask the user for permission and wait for explicit approval, even if a server or browser tab is already running.

## Stack

- **Framework**: Next.js 16 (App Router) with React 19
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **CMS**: Sanity v3 (schemas in `src/sanity/schemas/`, client in `src/sanity/`)
- **Animations**: GSAP — always use GSAP for animations (never CSS transitions or other libraries)

## Project structure

```
src/
  app/          # Next.js App Router pages + layout
  components/   # Shared React components
  sanity/       # Sanity client, schemas, image helpers
  types/        # TypeScript types
```

## GSAP skills

The following GSAP skills are available — invoke them with `/gsap-*` when needed:

| Skill | Purpose |
|---|---|
| `gsap-core` | Tweens, defaults, `gsap.to/from/set` |
| `gsap-timeline` | `gsap.timeline()`, sequencing |
| `gsap-scrolltrigger` | Scroll-driven animations |
| `gsap-plugins` | SplitText, Flip, Draggable, etc. |
| `gsap-react` | `useGSAP` hook, React integration patterns |
| `gsap-frameworks` | Next.js + GSAP setup and patterns |
| `gsap-performance` | Perf best-practices, will-change, GPU layers |
| `gsap-utils` | `gsap.utils` helpers |

## Scroll — Lenis

The page scroll is handled by **Lenis** (custom wrapper element, NOT `window`). This is critical for anything scroll-related:

- The scroll container is `<div id="smooth-scroll-container">` rendered by `SmoothScroll.tsx`
- The global Lenis instance is exposed via `src/lib/lenis.ts` → `globalLenisRef.current`
- To scroll to top: `globalLenisRef.current?.scrollTo(0, { immediate: true })` — never use native `scrollTo` or set `scrollTop` directly, Lenis will override it on the next RAF tick
- **GSAP ScrollTrigger** must use `scroller: document.getElementById("smooth-scroll-container")` — default `window` scroller won't work
- Lenis fires `ScrollTrigger.update()` on every scroll tick via `lenis.on("scroll", () => ScrollTrigger.update())` (set up in `SmoothScroll.tsx`)

## Vimeo videos

Vimeo players are managed via the `useVimeoPlayer` hook (`src/hooks/useVimeoPlayer.ts`):

- The Vimeo SDK is loaded once via a singleton promise (CDN script injection)
- Each `Vimeo169` or `VimeoTwoCards` component manages its own player lifecycle via the hook
- The iframe is injected dynamically into the `.projet-card_embed-vimeo-contain` / `.video-vimeo-two_embed-contain` element
- Play/pause is driven by GSAP ScrollTrigger (using Lenis scroller — see above)
- On tab switch (release ↔ backstage), React unmounts the inactive tab's content → hook cleanup runs → player is paused and ScrollTrigger is killed automatically. No manual kill needed.
- Mobile Safari unlock: a single global `touchstart`/`touchmove` listener pre-warms all active players
- Available frame components in `src/components/cases-frame/`:
  - `Frame01` — static image, 16:9 ratio
  - `Vimeo169` — single Vimeo video, 16:9
  - `VimeoTwoCards` — two Vimeo videos side by side, 16:9 wrapper with 2-col grid

## Conventions

- Font: **Aeonik** (`'Aeonik', sans-serif`)
- Primary dark color: `#0c0c0c`
- No comments unless the WHY is non-obvious
- Prefer editing existing files over creating new ones
- Always use `rem` for sizing and spacing — never `px`

## Assets — case-sensitivity (Vercel)

Vercel runs on Linux (case-sensitive filesystem); macOS is case-insensitive, so a casing mismatch works locally but 404s in production.

- Asset folders in `public/works/` use **PascalCase** (e.g. `Wastetide`, `FoundersFuture`) — paths in code must match the exact casing
- Page routes stay lowercase (`/works/wastetide`) — only **asset paths** (`/works/Wastetide/1.webp`) follow folder casing
- Before referencing an asset, verify the file exists with the exact name and extension (no guessing `.jpg` vs `.webp`)
- Renaming a folder's casing on macOS requires a two-step `git mv` (via a temp name)

## DOM naming — inspector-first

Every meaningful section or block must have an `id` following the pattern `[page]-[section]` (e.g. `about-hero`, `case-nav-tabs`).

Rules:
- Use the **page name** as prefix: `about-`, `case-`, `works-`, `home-`, etc.
- Separate words with `-`, all lowercase
- Apply to every layout container, section, and interactive block
- Sub-elements follow `[page]-[section]-[element]` (e.g. `case-nav-section-objectives`)
- This is mandatory on every new page and component — never skip it
- **No duplicate `id` across the entire codebase** — before adding an `id`, verify it doesn't already exist elsewhere (SVG-internal ids like `id="icon"` are exempt since they're scoped inside their `<svg>`)

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

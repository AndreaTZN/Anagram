# Anagram — Studio website

Design studio website for **Anagram**, a creative branding studio.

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

## Videos (Cloudflare R2)

Videos are MP4 files in the R2 bucket `anagram`, served from `https://media.anagram.club` (no Vimeo):

- Keys: `<project>/<release|backstage>/<n>.mp4` for case pages, `thumb/<name>.mp4` for grid thumbnails, `home/`, `reel/`. Pages declare a `const R2_<PROJECT> = "https://media.anagram.club/<project>"`
- Upload faststart MP4s (moov atom before mdat), 1080p max, so playback starts before the whole file loads
- Native `<video>` players use the `useNativeVideo` hook (`src/hooks/useNativeVideo.ts`):
  - The file is attached only near the viewport (200% margin) and detached when far away, so long pages don't buffer every video
  - Play/pause is driven by GSAP ScrollTrigger (using Lenis scroller — see above); the video fades in over its poster `Image` once it plays
  - On tab switch (release ↔ backstage), React unmounts the inactive tab's content → hook cleanup kills the triggers and frees the file
- `VideoSound` reads the file through Web Audio (scroll-driven filters), so it loads it with `crossOrigin="anonymous"`: the bucket's CORS rule (GET/HEAD from `*`) is required, or the video doesn't load at all
- Available frame components in `src/components/cases-frame/`:
  - `Frame01` — static image, 16:9 ratio
  - `Video169` — single video, 16:9
  - `VideoTwoCards` — two videos side by side, 16:9 wrapper with 2-col grid
  - `VideoImageCards` — video + image side by side
  - `VideoTextImage` — video, text and image grid (`ratio` sizes the video on mobile)
  - `VideoSound` — video with a sound toggle and scroll-driven audio effect
  - `NextCase` — `media={{ type: "video", videoSrc, posterSrc }}` or `{ type: "image", src }`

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

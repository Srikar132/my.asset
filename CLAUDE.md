# CLAUDE.md

Personal developer portfolio for **Srikar Chinthala**. A home page with scroll-driven GSAP sections, a `/works` gallery with Markdown case studies, a `/contact` page, and a `/design` kitchen-sink for the design system. Built around GSAP + ScrollTrigger, Lenis smooth scroll, and a Matter.js physics board.

---

## Commands

Run everything from the repo root.

```bash
npm run dev     # next dev on port 3000
npm run build   # production build
npm run start   # serve production build
npm run lint    # eslint (flat config)
npx tsc --noEmit
```

---

## Tech Stack

| Layer         | Choice                                                                                  |
|---------------|-----------------------------------------------------------------------------------------|
| Framework     | Next.js **16** (App Router) + React **19.2**                                            |
| Language      | TypeScript 5 (`strict: true`)                                                           |
| Styling       | Tailwind CSS **v4** (CSS-first, `@import "tailwindcss"`, tokens in `@theme`)            |
| Animation     | GSAP 3.13 + `@gsap/react` (`useGSAP`), ScrollTrigger, DrawSVGPlugin, TextPlugin, ScrambleTextPlugin, Flip |
| Smooth scroll | Lenis 1.3, driven by `gsap.ticker`                                                      |
| Physics       | matter-js 0.20 (math only, no canvas renderer)                                          |
| Markdown      | react-markdown + remark-gfm (case studies)                                              |
| Icons         | lucide-react                                                                            |
| Contact form  | `@emailjs/browser` (keys in `.env.local` as `NEXT_PUBLIC_EMAILJS_*`)                    |
| Fonts         | `next/font/google`: **Space Grotesk** (`--font-grotesk`, body), **Unica One** (`--font-display`, hero only), **DM Mono** (`--font-mono`, labels) |
| Images        | next/image; remote hosts `res.cloudinary.com`, `images.unsplash.com` (`remotePatterns`) |

three, react-three, react-icons, simple-icons and radix hover-card were removed as unused. Re-add only when a component needs them.

---

## Design system

Dark neutral base, one **white** accent, large radii (28px cards), thin borders, pill buttons. Tokens live in `app/globals.css` `@theme`:

| Token | Value | Use |
|-------|-------|-----|
| `page` | `#0e0e10` | page background |
| `card` | `#17171a` | raised surfaces |
| `fg` / `muted` | `#fff` / `#a3a3a8` | text |
| `brand` / `flair` / `pop` | `#ffffff` | accent: fills, button flair, accent text |
| `on-brand` / `on-flair` | `#0e0e10` | text on the accent |
| `panel` / `on-panel` | `#f5f5f3` / `#0e0e10` | light surfaces (skills board) |

Use utilities such as `bg-page text-fg bg-brand text-pop text-muted bg-card bg-panel`. Legacy tokens (`--background`, `--primary`, ...) still exist for older code. `body` sets `--font-fredoka: var(--font-grotesk)` so older inline `var(--font-fredoka)` styles render Space Grotesk. Body is uppercase by default via `text-transform: uppercase`; use `normal-case` on running text.

Custom animations: `animate-scroll-hint`, `animate-page-in`, `animate-marquee`.

**Reference rule:** when the user shows a reference image, add only the thing they point at (for example one color as an option). Do not restyle the whole site from it.

### `components/ds/` (the design system)
| File | Role |
|------|------|
| `Button.tsx` | Pill button. Variants `primary / outline / contrast / ghost`, sizes `md / lg`. Link when `href` is set (external `http` opens a new tab). `onLinkClick` hooks the page transition. Cursor-following circle "flair" from `useFlair`. |
| `useFlair.ts` | GSAP hook for the flair animation. Skips touch, instant under reduced motion. |
| `primitives.tsx` | Re-exports `Button`, `focusRing`; `ArrowCircle`, `Tag`, `Eyebrow`, `SectionHeading`, `Field`. |
| `blocks.tsx` | `FloatingNav` preview, `HeroPreview`, `Marquee`, `Strengths` cards, `SystemDiagram`, `ClosingCta`. |
| `WorkCard.tsx` | Thumbnail-first work card (4:3, optional hover video, phone-frame variant). |
| `Prose.tsx` | react-markdown component map. Drops the Markdown `h1`; exports `slugify` for h2 ids. |
| `styles.ts` | `focusRing` class string. |

`/design` (`app/design/page.tsx`) shows every piece. Add new components there first.

---

## Architecture

```
app/
  layout.tsx            # fonts, SmoothScrollProvider > TransitionProvider > SiteNav, #smooth-wrapper
  globals.css           # Tailwind, tokens, Lenis CSS
  (root)/page.tsx       # home
  works/                # page.tsx (grid), [slug]/page.tsx (case study), template.tsx (page-in)
  contact/page.tsx      # contact + Footer
  design/page.tsx       # kitchen sink (SiteNav hides here)
components/             # home sections, Contact, Footer
components/ds/          # design system
components/site/        # SiteNav, TransitionProvider
components/works/       # WorksExplorer, WorksGrid, WorkDetail, Gallery
data/                   # projects.ts, capabilities.ts, works/*.md
lib/                    # works.ts, playOnReach.ts
providers/              # ScrollSmoothProvider.tsx
```

Home page order: `HeroSection > Projects > AboutMe > HomeStrengths > MyCapabilities > HomeResume > HomeContact > Footer`.

### Providers
- `providers/ScrollSmoothProvider.tsx`: creates Lenis (`lerp: 0.09`), pumps it from `gsap.ticker`, disables `lagSmoothing`, syncs `ScrollTrigger.update`, forces `history.scrollRestoration = "manual"` and jump-to-top on load, refreshes ScrollTriggers after rAF / `load` / `document.fonts.ready`, sets `ignoreMobileResize`. Exposes `useLenis()`. Wraps children in `#smooth-wrapper > #smooth-content`. With reduced motion, smoothing is off.
- `globals.css` keeps the scrollbar track while Lenis is stopped (`.lenis-stopped { overflow-y: scroll }`) so the layout does not jump during transitions. Lenis still blocks wheel and touch input.
- Avoid tiny or redundant pins and `anticipatePin`; they stutter with Lenis. Prefer `scrub` + `invalidateOnRefresh`.

### Navigation and transitions
- `components/site/SiteNav.tsx`: floating pill nav on every page except `/design`. On `/` it waits for the hero's `intro:done` window event (9 s fallback). GSAP reveal: the pill opens from its center (clip-path), items stagger in, the "srikar.dev" logo scrambles in (ScrambleText, "srikar" and ".dev" separately). Below 420px the "Let's talk" button is hidden and "Contact" is in the mobile menu. The mobile menu closes on Escape and when the window grows past `md`.
- `components/site/TransitionProvider.tsx`: `usePageTransition()` exposes `navigate(href, label)` and `onLinkClick(href, label)`. Full-screen overlay opens with `scaleY` from the center, braces draw (DrawSVG), the label scrambles in, then it routes or jumps, waits two rAFs + 120 ms, and closes. Lenis is stopped during it, so section jumps use `scrollTo(target, { immediate: true, force: true })`. It waits for hash targets to mount and calls `ScrollTrigger.refresh()` first. It sets `document.documentElement.dataset.transitioning` while running and fires a `transition:done` window event when done. Reduced motion skips the animation.
- Hero fires `intro:start` and `intro:done` window events.
- Always use `onLinkClick` for in-site links that should run the transition.
- `components/site/Cursor.tsx`: custom accent-colored arrow on mouse devices only, moved with `gsap.quickTo`. Grows over links and buttons; steps aside for the native I-beam over text fields.

- `components/site/ColorPreview.tsx`: `?color=ff7a59` (or a color name) previews another accent for that tab; `?color=reset` restores. Use `var(--color-brand)`, not the hex, so the preview reaches it.

### Scroll reveals
Use `lib/playOnReach.ts` (`playOnReach(animation, triggerEl, start)`) for one-shot reveals instead of `scrollTrigger: { once: true }`. A plain `once` trigger misses when the page opens already scrolled past the section (back button, nav jump) and leaves content hidden. For state tied to a section (like the project counter), drive it from `onToggle` + `onRefresh`, not from enter/leave events.

### Data
- `data/projects.ts`: hackathon `Project[]` for the home Projects stack. Default export.
- `lib/works.ts`: single source for `/works`. `WorkProject` has `slug`, `type` (`product | client`), `name`, `description`, `category`, `techStack`, `kind` (`app | website`), `images`, optional `video`, `badge`, `github`, `live`, `contentPath`, `architecture`. Hackathon works reuse `data/projects.ts`. Helpers `getWork`, `workHref`. Works with a `contentPath` get a case-study page rendered from `data/works/*.md` (`staylit`, `nexus-ai`, `heal-verse`, `infraink`); others link straight to `live`.
- `data/capabilities.ts`: `TABS` for the skills board; items are `{ kind: 'tag', data }` pills with a tone (colors defined at the top of the file).
- Work images: one folder per project, `public/projects/<project-name>/shot-N.webp` (WebP, status bars cropped for app screens). No other image folders for works. The home page shows only StayLit, Nexus AI and Heal Verse (`data/projects.ts`); `/works` shows everything (`lib/works.ts`).

### Home components
| File | Role |
|------|------|
| `HeroSection.tsx` | Original intro animation: loading box, DrawSVG braces, "Rendering.." to "Hello!", description lines. Box scales to 1.2 and moves up 90px; braces `strokeWidth={3}`. Fires `intro:start` / `intro:done`, restarts Lenis at the end. Scroll hint at bottom center hides after 40px of scroll. Uses `h-svh`. |
| `Projects.tsx` + `ProjectSection.tsx` | Signature section: native sticky stacking (each card `sticky top-0 h-dvh`, increasing z-index). Cards scale/fade as the next covers them. Fixed counter pill + SVG progress ring driven by `onToggle` / `onRefresh`. Card text sits bottom-left on desktop. Images auto-cycle with GSAP Flip. Do not replace this with a grid. |
| `AboutMe.tsx` | Word-by-word reveal (`playOnReach`). |
| `HomeStrengths.tsx` | Editorial list (UI design, System design, Full stack): thin rules draw in, rows rise in, accent fill rises on hover. Continues the About text, not cards. |
| `MyCapabilities.tsx` | Matter.js board on a cream `bg-panel` card. Heading and tabs overlay the card (pointer-events none, tabs auto); the stage fills the whole card so pills fall from its top edge. Pills spawn when the board is visible, waiting for `transition:done` if a transition is running. On resize the walls are rebuilt and stray bodies pulled back in. Smaller pills under 640px. Height `h-svh min-h-[34rem]`. |
| `HomeResume.tsx` | One slim line with a dog-eared sheet that links to the résumé. Link lives in `data/resume.ts`; renders nothing while empty. |
| `HomeContact.tsx` | Centered on the page background: the site's braces draw, then part around one giant "Let's talk" link to `/contact`; copy-email pill below. `id="contact"`. |
| `Footer.tsx` | Four columns (brand, pages, socials, email + live IST clock), back-to-top, and a giant faded all-caps "SRIKAR DEV" sized by JS to span the footer width and cropped to its top 70%. Exports `EMAIL`. Used on home and `/contact`. |
| `LeftBrace.tsx` / `RightBrace.tsx` | SVG braces. Accept `pathRef` (DrawSVG), `color`, `visibility`, `strokeWidth`. |

### Works components
`WorksExplorer` (header, `WorksGrid`, `ClosingCta`), `WorksGrid` (`md:2 / xl:3` columns of `WorkCard`), `WorkDetail` (case study: buttons, tags, screenshots, `SystemDiagram`, sticky "On this page", `Prose`). Case-study screenshots use `Gallery` (hero plus masonry, ratios read server-side by `lib/imageSizes.ts`).

### Contact
`Contact.tsx` (`/contact`): one centered `max-w-md` column. Short heading, three labelled rounded fields and a full-width send button, then the round portrait between the site braces. Confetti (`lib/cheer.ts`) plays on a browser's first visit. A successful send swaps the form for `Thanks.tsx` (self-drawing tick) and cheers again. EmailJS fields `from_name`, `reply_to`, `message`.

---

## Conventions and gotchas

- Animated components are `'use client'`; register plugins at module top (`gsap.registerPlugin(...)`).
- Wrap GSAP in `useGSAP(() => {...}, { scope })`; use `gsap.matchMedia` for `prefers-reduced-motion`.
- Control scroll through `useLenis()`, never raw `window.scrollTo` for smooth motion.
- ESLint (react-hooks): no setState synchronously in an effect, no ref writes during render.
- Section anchors: `#work`, `#about`, `#strengths`, `#skills`, `#contact`.
- Path alias `@/*` maps to the repo root.
- Remote images need a host in `next.config.ts` `images.remotePatterns`.
- Design on both desktop and mobile; check window resize behavior (physics board, footer name, nav).
- Hero display font is `--font-display` via raw `var(--font-display)`, not the `@theme` token.
- Physics pills read inline styles, not Tailwind; colors live in `data/capabilities.ts`.
- `public/` is expected to hold `favicon.ico`, `github.svg`.
- `TASKS.md` holds the audit list and remaining work (InfraInk entry, UI showcase assets, og-image, accessibility pass).

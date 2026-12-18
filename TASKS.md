# TASKS

Plan to take the portfolio from half-finished to finished. Items marked *(likely)* come from reading the code and still need a check in the browser.

## Goal

The site should show three things:

1. **Full-stack developer**, with real shipped work.
2. **Taste in UI design**: clean, premium, distinctive.
3. **Strength in system design**: architecture, trade-offs, how the parts fit.

## Design direction (awaiting approval at `/design`)

| Element | Choice |
|---|---|
| Base | Neutral near-black `#0E0E10` |
| Light panels | Neutral paper `#F5F5F3` |
| Accent | **Chosen: Sky `#7CB7FF`** for buttons, highlights and links. Cream `#EBE2CC` replaces white for text and light panels |
| Buttons | Full pill with GSAP cursor-following flair on hover |
| Cards | Large radius (28px), thin borders, circular arrow button |
| Type | **Chosen: Space Grotesk** for headings and body. DM Mono for small labels |
| Motion | Small and calm. Honors `prefers-reduced-motion` |
| Minimums | 12px text, 44px touch targets, 4.5:1 contrast, visible focus |

No existing page changes until this direction is approved.

## Phase 0: approval

- [x] Build `/design` kitchen sink
- [x] Choose font and accent: Space Grotesk + Sky
- [ ] Approve buttons, cards, nav and case-study layout, or list changes

## Phase 1: content to collect

- [ ] Full list of works to show, including client work
- [ ] Per work: screenshots, live link, repo link, your role, year, stack
- [ ] InfraInk: description, links, stack
- [ ] Focus app mockup (orange screens): confirm it is your own design and which project it belongs to
- [ ] Architecture notes per project (components, data flow, key decisions, trade-offs)
- [ ] Résumé PDF, experience, education

## Phase 2: redesign with the approved system

- [x] Home hero: huge thick braces, tracer light + counter intro, headline and call to action (needs a look in the browser)
- [x] Fixed floating navbar on every page, using real links (home: appears after the intro)
- [x] Work section on home: original sticky-stack project cards kept (restyled lightly); client work is not on the home page yet, only on `/works`
- [ ] Strengths section: full stack, UI design, system design
- [ ] About: concrete facts, not only a general paragraph
- [x] `/works` cards are thumbnail-only (image, name, category). No filters
- [x] `/works/ui` UI showcase page, reached from an edge tab on `/works`; shows the design language
- [ ] UI shots: add them as works with `type: "ui"` (see `lib/works.ts`), then build the lightbox viewer
- [ ] Hover-video thumbnails: drop an `.mp4` in `public/works/` and set `video` on the work
- [ ] Skills: replace or restyle the physics board; remove 🍑, 👻, "No code"
- [x] `/works`: same look as home, thumbnails, details visible without hover (filters not done)
- [x] `/works/[slug]`: premium Markdown page with meta, contents list, architecture diagram, screenshots
- [ ] One source of project data (merge `data/projects.ts`, `data/freelance.ts`, `lib/works.ts`)
- [ ] Contact page and footer in the new system

## Phase 3: fix the audit findings

Some of these disappear on their own when the page is rebuilt in Phase 2.

### Fix first

- [ ] Client work missing from the home page (it is on `/works`)
- [x] Navbar disappears after the hero
- [x] "← BACK" on `/contact` only scrolls to top (`ContactNavbar.tsx`)
- [ ] Hero: about 4s intro that replays on every visit, only `h1` ends as "Hello!", 11px thin text, no call to action
- [ ] "See all works" leads to the same 3 projects
- [ ] `/og-image.png` is referenced in `app/layout.tsx` but does not exist

### Code bugs

- [ ] Hero scroll lock never runs (`lenis` is still `null`); hero cleanup resets `scrollRestoration` to `auto`
- [ ] Website screenshot cards have a 28px/20px gap at the bottom (`ProjectSection.tsx`, browser bar commented out)
- [ ] Physics drag: no `pointercancel`, no `touch-action` (`MyCapabilities.tsx`)
- [ ] Case-study pages show the title twice, with two `h1`
- [ ] `font-mono` does not use DM Mono (`globals.css` needs `--font-*`, not `--font-family-*`)
- [ ] Montserrat 900 and light weights used but not loaded
- [ ] Contact page reveal skips the form and left column
- [ ] Project counter flashes "00" when scrolling back up
- [ ] Lint: 5 errors, 8 warnings

### Accessibility

- [ ] Reduced motion in hero, nav overlay, smooth scroll, footer, physics board
- [ ] Screenshot carousel stops under reduced motion and can be paused
- [ ] Contrast: inactive skill tabs, white text on orange/grey pills, 25–40% opacity small text
- [ ] No text under 12px
- [ ] Touch targets of 44px: hamburger, skill tabs, footer and social links
- [ ] Skill tabs: focus ring and selected state
- [ ] Mobile menu: `aria-expanded`, Escape to close, focus trap
- [ ] Contact form: announce success and error, add `autocomplete`

### UX

- [x] Nav "Loading" transition rebuilt in the new style (center-expand, scrambled name); needs a look in the browser
- [ ] Section links update the URL
- [ ] Works details not hover-only; hover-card GitHub/Live icons are not clickable
- [ ] Case studies need screenshots
- [ ] *(likely)* Project counter overlaps card text
- [ ] *(likely)* Project cards clip on short phones
- [ ] Résumé download, experience, education
- [ ] Mobile menu says "© 2025"

### Performance and cleanup

- [ ] Stop carousel timers offscreen and for the hidden desktop/mobile copy
- [ ] Optimize blurred background images
- [ ] Remove unused packages: `three`, `@react-three/*`, `@fluejs/noscroll`, `simple-icons`, `react-icons`
- [ ] Per-page title and description for case studies
- [ ] `public/creonex.png` is deleted in the working tree but `data/freelance.ts` still points to it; `accent: ''` breaks the fallback gradient
- [ ] Update `CLAUDE.md` (describes an older hero, global uppercase, old pins)

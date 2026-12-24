# srikar.dev

Personal portfolio: a scroll-driven home page, a `/works` gallery with Markdown case studies, and a contact page.

## Stack

Next.js 16 (App Router), React 19, TypeScript (strict), Tailwind CSS v4, GSAP with ScrollTrigger, Lenis, matter-js, EmailJS.

## Run it

Needs Node.js 24.

```bash
npm ci
npm run dev      # http://localhost:3000
```

| Command            | Does                    |
|--------------------|-------------------------|
| `npm run build`    | Production build        |
| `npm run start`    | Serve the build         |
| `npm run lint`     | ESLint                  |
| `npx tsc --noEmit` | Type check (after build) |

CI runs lint, build and type check on every pull request.

## Environment

The contact form sends through EmailJS. Put these in `.env.local`, and in the host's settings for deployments:

```
NEXT_PUBLIC_EMAILJS_SERVICE_ID=
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=
```

The template receives `from_name`, `reply_to` and `message`. Without these values the form asks visitors to email instead.

## Layout

```
app/          routes, sitemap, robots, 404
components/   home sections; ds/ design system, site/ nav, transitions, cursor, works/
data/         projects, skills and case studies (works/*.md)
lib/          works catalogue and helpers
providers/    smooth scroll
```

`/design` shows every design system component.

## Decisions

- **One animation clock.** Lenis is driven from `gsap.ticker`, so smooth scroll, ScrollTrigger and physics do not run competing frame loops.
- **Physics without a canvas.** matter-js does the math only; the skill pills are real DOM elements positioned from the simulation.
- **Reveals that survive back navigation.** `lib/playOnReach.ts` plays one-shot animations even when a page opens already scrolled past the section.
- **Reduced motion.** With `prefers-reduced-motion`, the intro, smooth scroll, card scaling and falling pills are skipped.

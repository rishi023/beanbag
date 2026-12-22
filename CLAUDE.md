# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Marketing site for **BeanBag Digi Studio** ("BeanBag" in the navbar, "BeanBag Digi Studio" in footer/legal copy — never "bean-bag"/"BEAN-BAG"). It's a product & software studio in Mumbai that builds custom software and owns SchoolDash (live, schooldash.in) and CollegeDash (coming soon). React 19 + TypeScript + Vite 8 + Tailwind CSS v4. No backend, no tests.

## Commands

- `npm run dev` — dev server at http://localhost:5173
- `npm run build` — `tsc -b` type-check, then `vite build` to `dist/` (type errors fail the build; `noUnusedLocals`/`noUnusedParameters` are on)
- `npm run lint` — oxlint (`.oxlintrc.json`); `only-export-components` warns when a `.tsx` file exports non-components, so keep hooks/helpers/data in `.ts` files
- `npm run preview` — serve the production build

## Architecture

- **Routing** is a tiny custom History-API router in `src/lib/router.ts` (`useLocation`, `navigate`, `useInitialHashScroll`) plus `components/ui/Link.tsx`. Routes are a map in `src/App.tsx`; unknown paths render `NotFoundPage`. Hosting must serve `index.html` for all paths (SPA fallback). `Link`/`ButtonLink` route internal paths and open `http(s)` URLs in a new tab with `rel="noopener"` (deliberately not `nofollow`).
- **Pages** live in `src/pages/` (Home, Services, Products, About, Contact, plus Privacy/Terms/404 in `SimplePages.tsx`). Each calls `usePageMeta` (`src/lib/seo.ts`) for title/description/canonical/OG tags. **SEO rule: exactly one `<h1>` per page**; section headings are `<h2>` (via `SectionHeader`), card titles `<h3>`.
- **Content data** is centralized: `src/data/site.ts` (contact details, form topics, metrics, partner logos, testimonials, optional `formEndpoint`) and `src/data/products.ts` (product copy + `accentStyles`). Tailwind classes in `accentStyles` are written out in full so the compiler finds them — don't build class names dynamically.
- **Honest-content rule:** `partnerLogos` and `testimonials` are empty on purpose; `LogoStrip` and `Testimonials` render nothing until real entries exist. Metrics with `value: null` are hidden (the strip shows the first four with values). Never add made-up clients, quotes, or numbers.
- **Contact form** (`components/shared/ContactForm.tsx`) is used on Home (`homeTopics`) and `/contact` (`contactTopics`). `?topic=<id>` in the URL pre-selects a pill (e.g. `/contact?topic=collegedash`, `/?topic=collegedash#contact`). If `site.formEndpoint` is empty, submitting opens WhatsApp with the inquiry pre-filled; otherwise it POSTs JSON there.
- **Mockups** in `components/mockups/` are coded, illustrative UI (SchoolDash dashboard/parent app, CollegeDash frosted preview, process and service diagrams) — sample numbers only.
- **Shared sections** in `components/shared/Blocks.tsx`: `PageHero`, `ClosingCTA`, `ContactDetails`, `MetricsStrip`, `TechBadges`, `LogoStrip`, `Testimonials`.
- **UI primitives** in `components/ui/`: `Section`/`SectionHeader`/`Eyebrow`, `Reveal` (scroll-in animation via `useScrollReveal`), `Button`/`ButtonLink` (variants `primary` lime, `white`, `secondary`, `ghost`), `Accordion`, `Badge`, `Card`/`IconTile`, `Logo`.

## Styling

Tailwind v4 via `@tailwindcss/vite` (no config file). Design tokens are in `@theme` in `src/index.css`: `ink` (#0a0a0c background), `panel` (#121216 cards), `line`/`line-strong` (borders), `lime` (#b8f957 primary CTAs/indicators), `font-display` (Inter Tight for headings). Custom utilities there: `grid-bg`, `hero-glow`, `lime-glow`, `section-glow`, `card-sheen`, `mask-fade-x`, plus `animate-fade-up`/`animate-float`/`animate-marquee`. Use `cn()` from `src/lib/utils.ts` for conditional classes. SchoolDash uses the sky accent, CollegeDash violet.

Static SEO/OG/JSON-LD tags live in `index.html`; the share image is `public/og-image.png` (1200×630).

Headless-Chrome screenshots can freeze `Reveal` transitions mid-fade or skip delayed ones; verify visuals in a real browser before assuming a rendering bug.

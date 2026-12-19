# BeanBag Digi Studio — website

Marketing site for BeanBag Digi Studio, a product & software studio in Thane, and creators of SchoolDash and CollegeDash.

Built with React, TypeScript, Vite and Tailwind CSS v4.

## Quick start

```bash
npm install
npm run dev
```

Open http://localhost:5173.

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Type-check and production build |
| `npm run lint` | Lint with oxlint |
| `npm run preview` | Preview production build |

## Pages

`/` Home · `/services` · `/products` · `/about` · `/contact` · `/privacy` · `/terms`

The site is a single-page app: configure your host to serve `index.html` for every path.

## Before launch — content to fill in

All in `src/data/site.ts` unless noted:

- `metrics`: real **schools digitized** and **students managed** counts (hidden while `null`).
- `partnerLogos`: real school/client logos (monochrome) in `public/logos/`. The strip appears once added and scrolls as a marquee at 5+ logos.
- `testimonials`: real quotes only. The section appears once added.
- `formEndpoint`: optional form backend URL. Without it, the contact form sends inquiries via WhatsApp.
- `schoolDashDemoUrl`: the SchoolDash demo-booking page.
- `src/pages/AboutPage.tsx`: optional LinkedIn URLs for leadership.
- `src/pages/SimplePages.tsx`: full Privacy Policy and Terms text.
- Verify the infrastructure badges (AWS/Google Cloud, Razorpay/UPI, etc.) in `src/components/shared/Blocks.tsx` match what you run on.

# InvestoXpert Homepage Assignment

A responsive homepage implementation based on the supplied InvestoXpert Figma design, built with **Next.js 16 App Router**, **React 19**, **TypeScript**, and **Tailwind CSS v4**.

## Run locally

Use Node.js 20.9 or later.

```bash
npm install
npx next dev --webpack   # or npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To run the production build and server:

```bash
npm run build
npm start
```

> Note: `package.json` uses `next build --webpack` so builds work reliably even when `node_modules` is symlinked.

## Project structure

```text
src/
  app/
    layout.tsx          Root layout loading Plus Jakarta Sans via next/font/google
    page.tsx            Server-rendered homepage composition (force-dynamic)
    globals.css         Shared CSS tokens, hero/timeline styling, responsive rules
  components/
    PropertySearch.tsx  Client Component for Buy / Rent / AI search mode & form state
    sections/           Modular homepage sections (Hero, Developers, Projects, Market,
                        Market Intelligence, Awards, Consultation, Values, Presence,
                        Testimonials, Past Events, Journey, Culture, Connection,
                        Conversation, FAQs, and Footer)
  data/
    homepage.ts         Shared constants, trust pillars, and FAQ content
public/
  images/               Local Figma-exported photography and assets
```

## SSR & Architecture Explanation

- **Server-Side Rendering (`src/app/page.tsx`)**: `export const dynamic = "force-dynamic"` opts the `/` route into **request-time Server-Side Rendering (SSR)**. Every request renders the full HTML for all 17 homepage sections on the server before streaming to the browser, ensuring fast First Contentful Paint and complete SEO crawlability.
- **Selective Client Hydration**: Only interactive sections (`PropertySearch`, `ProjectsSection`, `EditorialSections`, `TestimonialsSection`, and `EventsSection`) use `"use client"` for local UI state (search mode tabs, project city/category filters, insight and event carousels, and YouTube testimonial switching). All static content sections remain pure React Server Components with zero client JS overhead.
- **Responsive Design**: Verified without horizontal overflow across `320px`, `390px`, `768px`, `1024px`, and `1440px` viewports.

## Known Limitations & Demo Scope

- Property search, project filters, and city selection operate on curated demo data in the UI rather than a live backend database or AI search API.
- Primary CTAs link to `#contact`, `tel:+919880083870`, `mailto:info@investoxpert.com`, Google Maps office queries, or the official InvestoXpert website (`investoxpert.com`).
- Header/footer brand logo and YouTube testimonial embeds reference `investoxpert.com` / `youtube-nocookie.com`.

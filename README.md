# InvestoXpert homepage assignment

A responsive homepage prototype based on the provided InvestoXpert Figma design, built with Next.js App Router, TypeScript, React, and Tailwind CSS.

## Run locally

Use Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Open http://localhost:3000. Run `npm run build` to check the production build, then `npm start` to serve it.

## Project structure

```text
src/
  app/                 App Router page, root layout, and global styles
  components/
    PropertySearch.tsx Interactive search UI
    sections/          Homepage sections and footer
  data/                Homepage content
public/                Local static assets
```

## Implementation

- `src/app/page.tsx` renders the homepage on the server. `force-dynamic` opts the route into request-time server rendering.
- `src/components/PropertySearch.tsx` is a small Client Component for the search tabs and form state.
- Tailwind CSS is configured through PostCSS; `src/app/globals.css` contains shared styles and responsive breakpoints.
- The page adapts its layout for mobile, tablet and desktop, and uses semantic headings, form labels and keyboard-visible focus states.

## Current limitations

This is a prototype, not a complete reproduction of every section in the supplied Figma. Some images are referenced from the public InvestoXpert website and may differ from the supplied design or become unavailable. The property form is a UI demo: it does not query a database or AI service. Links direct to the public site or contact information.

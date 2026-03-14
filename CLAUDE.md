# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm install          # Install dependencies
npm run dev          # Start dev server on http://localhost:3000
npm run build        # Production build to dist/
npm run preview      # Preview production build locally
npm run lint         # Type-check with tsc --noEmit (no test runner configured)
npm run clean        # Remove dist/
```

Requires a `.env` file with `GEMINI_API_KEY` (see `.env.example`).

## Architecture

**Stack:** React 19 + Vite + TypeScript + Tailwind CSS v4 + React Router v7 + Motion (Framer Motion)

**App structure:**
- `src/App.tsx` — router root; all routes wrapped in `<Layout>`
- `src/components/Layout.tsx` — persistent shell: Navbar + Footer + WhatsAppButton + page transition wrapper
- `src/pages/` — one file per route (`Home`, `Shop`, `InstallmentPlan`, `About`, `Contact`)
- `src/components/` — reusable UI (`ProductCard`, `Navbar`, `Footer`, `WhatsAppButton`)
- `src/constants.ts` — **sole data layer**: all product data (21 iPhone models with pricing/installment info), testimonials, and contact info live here
- `src/types.ts` — `Product` and `Testimonial` interfaces

**No backend or database.** All data is static in `constants.ts`. Customer inquiries go through WhatsApp (`wa.me/` links with pre-filled messages). The contact form is frontend-only (simulates submission with a 1.5s delay).

**State:** Local `useState` only — no global store. `Shop.tsx` manages search/filter/price-range state; `Contact.tsx` manages form submission state.

**Styling conventions:** Tailwind utility classes throughout. Color scheme: black background, white text, amber (`#f59e0b`) accents. Fonts: Inter (body) and Space Grotesk (display). Use `clsx`/`tailwind-merge` for conditional class merging.

**Animations:** Motion library (`motion/react`) used for page transitions (fade + slide), hover effects, staggered list reveals, and modals. Page transitions are handled in `Layout.tsx`.

**Path alias:** `@/` resolves to the project root (configured in `vite.config.ts` and `tsconfig.json`).

**Deployment:** Targets Google AI Studio / Cloud Run. `DISABLE_HMR=true` disables hot reload for that environment. `APP_URL` is injected at runtime by Cloud Run.

# Eureka School System — Website

Next.js 14 (App Router) + TypeScript + Tailwind frontend for the Eureka
School System website. Content (blog, programs, site settings) is managed
in Sanity CMS; admissions/contact forms post to the separate
`eureka-school-api` backend.

## Local setup

1. `npm install`
2. Copy `.env.example` to `.env.local` and fill in real values:
   - `NEXT_PUBLIC_SANITY_PROJECT_ID` / `NEXT_PUBLIC_SANITY_DATASET` — from your Sanity project (see the CMS section of the technical plan, still to be set up per Phase 4)
   - `NEXT_PUBLIC_API_URL` — `http://localhost:4000` while running `eureka-school-api` locally
   - `NEXT_PUBLIC_TURNSTILE_SITE_KEY` — from your Cloudflare Turnstile site
3. `npm run dev` — starts the site on `http://localhost:3000`

**Run the backend too** — the admissions/contact forms won't work without
`eureka-school-api` running locally (see that repo's README).

## What's scaffolded vs. still TODO

**Done:**
- Brand tokens wired into `tailwind.config.ts` + `globals.css`
- Header, mega menu (desktop + mobile), footer — all reading from one shared `lib/navigation.ts`
- Home page (Hero, Featured pair, Blog strip, Download banner)
- Admissions and Contact pages with fully working forms (React Hook Form + Zod + Turnstile), posting to the Express API
- Static Programs / Academics / About / Philosophy / Blog placeholder pages

**Still TODO (see the technical plan's Phase 4 and Content Checklist):**
- Wire `/blog`, `/blog/[slug]`, and the home `BlogStrip` to real Sanity queries (currently placeholder text)
- Create the Sanity schemas (`post`, `program`, `siteSettings`) and embed/link the Studio
- Swap the placeholder `Crest` SVG for the real logo file
- Replace all `[Add ...]` contact placeholders with real campus details
- Add real campus photos in place of the icon tiles on the home page cards

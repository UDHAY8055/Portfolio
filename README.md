# Udhayveer Singh · Portfolio

My personal portfolio: automation, bots and web projects, plus experience, skills and contact.

- **Stack:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4
- **Hosting:** Vercel (every push to `main` deploys)

## Adding a project
All content lives in [`lib/data.ts`](lib/data.ts). Add one entry to `PROJECTS` and the home page card
and its `/projects/<slug>` case study page appear automatically.

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Own domain
When the portfolio gets a domain, set `NEXT_PUBLIC_SITE_URL` in Vercel (or edit `lib/site.ts`).

# MonoPoly IT — Consulting & Staffing website

Marketing site built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS v4**, and **Motion** for animation.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

## Project structure

```
src/
  app/
    actions/forms.ts      Server Actions for the contact + newsletter forms (server-side validation)
    layout.tsx            Fonts, metadata, navbar, footer
    page.tsx              Home page — composes the sections below
    privacy/, terms/      Placeholder legal pages
  components/
    layout/               Navbar (active-section tracking, mobile menu), footer, newsletter form
    sections/             Hero, Services, Stats, Staffing, Approach, Mission, Contact
    ui/                   Reusable primitives: Reveal/Stagger, SpotlightCard, Counter, Magnetic, Marquee, …
  hooks/                  useActiveSection
  lib/
    site.ts               Brand name, contact details, nav items  ← edit first
    content.ts            All copy: services, stats, staffing models, phases, roles, principles
    motion.ts             Shared easing + variants
```

## Customising

- **Branding & contact info:** `src/lib/site.ts`
- **Copy and services:** `src/lib/content.ts`
- **Colours / fonts:** design tokens in the `@theme` block of `src/app/globals.css`
- **Form delivery:** replace `deliver()` in `src/app/actions/forms.ts` with your email provider or CRM (Resend, HubSpot, etc.). It currently logs submissions in development.

## Animation notes

All motion respects `prefers-reduced-motion`. Pointer-driven effects (spotlight cards, magnetic buttons, emblem tilt) write to CSS variables / motion values so they never re-render React.

## AI help desk

A floating chat (bottom-right on every page) answers visitor questions about the company using Claude.

- Widget: `src/components/chat/help-desk.tsx`; API route: `src/app/api/chat/route.ts`
- What it knows: `src/lib/help-desk/knowledge.ts`, built from `src/lib/content.ts` and `src/lib/site.ts`. Add extra facts (hours, FAQs) to `extraFacts` there.
- Setup: set `ANTHROPIC_API_KEY` in `.env.local` for local dev and in the Vercel project's environment variables for production. Without it the chat replies with the contact email and phone.
- Abuse guard: 20 messages per IP per 10 minutes, 20 turns of history, 2,000 characters per message.

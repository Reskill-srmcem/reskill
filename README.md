# Reskill Campus — Phase 1 public website

Stack: React, TypeScript, Vite, Tailwind CSS v4, shadcn/ui-style components (Radix + cva), Framer Motion, React Router, TanStack Query, React Hook Form + Zod.

    npm ci             # deterministic dependency install
    npm run dev        # development
    npm run build      # typecheck + production build

Routes: / /about /team /events /events/:slug /programs /contact. For hosting, rewrite all paths to index.html (`public/_redirects` is included for Netlify-style hosts).

## Content to confirm before launch (src/data)
- site.ts: contact email, social links, production base URL, affiliation wording. Empty values are hidden or shown honestly.
- team.ts: Chapter Lead name, approved photos (`photo: { src, alt }`).
- events.ts: seed events are flagged `demo: true`; replace with confirmed events.
- lib/events.ts: swap the two fetch functions for real API calls; pages already use TanStack Query with loading and error states.

## Notes
- The contact form never claims to send. It opens a mailto link only when `site.contactEmail` is set.
- Event pages show "Registration opening soon" unless `registrationUrl` exists.
- Recharts is installed for Phase 2 analytics but unused; no fake metrics are shown. Remove it if you prefer.
- Add more shadcn/ui components with `npx shadcn@latest add <name>` (components.json is configured).
- Platform is maintained by Arpit Upadhyay

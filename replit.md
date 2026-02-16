# QuizMaster Landing Page

## Overview

This is a full-stack landing page application for "QuizMaster," a Brazilian Portuguese quiz app with 400+ trivia questions. The project is a high-conversion sales/landing page designed to capture leads (email signups) with persuasive copy, countdown timers, testimonial carousels, and a phone mockup. The content is entirely in Portuguese (Brazilian). It is NOT the quiz app itself — it's the marketing page for it.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend
- **Framework:** React 18 with TypeScript
- **Bundler:** Vite (dev server proxied through Express in development)
- **Routing:** Wouter (lightweight client-side router) — currently only has `/` (Home) and a 404 page
- **Styling:** Tailwind CSS with CSS variables for theming (dark theme with purple/green accents). Uses shadcn/ui component library (New York style) built on Radix UI primitives
- **Animations:** Framer Motion for scroll-reveal animations and interactive elements
- **Carousel:** Embla Carousel with autoplay plugin for testimonials
- **State Management:** TanStack React Query for server state (mutations for lead capture)
- **Path Aliases:** `@/` maps to `client/src/`, `@shared/` maps to `shared/`

### Backend
- **Runtime:** Node.js with Express
- **Language:** TypeScript, executed via `tsx`
- **API Pattern:** Single REST endpoint (`POST /api/leads`) for email lead capture
- **Route Contracts:** Shared route definitions in `shared/routes.ts` using Zod schemas — both client and server reference the same input/output types
- **Build:** Custom build script (`script/build.ts`) that uses Vite for the client and esbuild for the server, outputting to `dist/`

### Database
- **Database:** PostgreSQL (required via `DATABASE_URL` environment variable)
- **ORM:** Drizzle ORM with `drizzle-zod` for schema-to-validation integration
- **Schema:** Single `leads` table with `id` (serial), `email` (text), and `created_at` (timestamp)
- **Migrations:** Managed via `drizzle-kit push` (`npm run db:push`)
- **Connection:** `pg` Pool in `server/db.ts`

### Key Design Decisions

1. **Shared types between client and server:** The `shared/` directory contains both the database schema (`schema.ts`) and API route contracts (`routes.ts`). This ensures type safety across the full stack — the client's mutation hooks reference the same Zod schemas used for server-side validation.

2. **Monorepo-style single project:** Client code lives in `client/`, server in `server/`, shared types in `shared/`. The Vite dev server is embedded inside Express during development (`server/vite.ts`), and in production the built static files are served by Express (`server/static.ts`).

3. **Mobile-first dark theme:** The CSS uses HSL CSS variables defined in `client/src/index.css`. The design is dark-themed with vibrant purple primary and green accent colors, targeting a gaming/app aesthetic.

4. **Storage abstraction:** `server/storage.ts` defines an `IStorage` interface with a `DatabaseStorage` implementation. This pattern allows swapping storage backends if needed.

### Project Structure
```
client/           → React frontend (Vite)
  src/
    components/   → Custom components (LeadForm, PhoneMockup, CountdownTimer, TestimonialCarousel)
    components/ui/→ shadcn/ui primitives
    hooks/        → Custom hooks (use-leads, use-toast, use-mobile)
    lib/          → Utilities (queryClient, cn helper)
    pages/        → Page components (Home, not-found)
server/           → Express backend
  index.ts        → Entry point, Express app setup
  routes.ts       → API route registration
  storage.ts      → Database access layer
  db.ts           → PostgreSQL connection pool
  vite.ts         → Vite dev server middleware
  static.ts       → Production static file serving
shared/           → Shared between client and server
  schema.ts       → Drizzle database schema + Zod validators
  routes.ts       → API contract definitions
script/           → Build scripts
```

## External Dependencies

- **PostgreSQL:** Required. Connection string via `DATABASE_URL` environment variable. Hosts the `leads` table for email capture.
- **Google Fonts:** Space Grotesk and Inter fonts loaded via CDN in `index.css`; additional fonts (Architects Daughter, DM Sans, Fira Code, Geist Mono) linked in `index.html`
- **Unsplash:** Testimonial avatar images loaded from `images.unsplash.com`
- **No authentication:** The app has no auth system — it's a public landing page with a simple email capture form
- **No external API integrations:** No payment processors, email services, or analytics are currently integrated (though Stripe and Nodemailer appear in the build allowlist for potential future use)
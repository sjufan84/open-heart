# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Open Heart Institute — a contemplative community platform for blog posts, video content, and live-streamed events. Built with Next.js 16 (App Router), Convex backend, Clerk authentication, and shadcn/ui components.

## Commands

| Task | Command |
|------|---------|
| Dev server | `npm run dev` |
| Build | `npm run build` |
| Lint | `npm run lint` |
| Test | `npm run test` |
| Single test | `npx vitest run tests/path/to/file.test.ts` |
| Test UI | `npm run test:ui` |
| Coverage | `npm run test:coverage` |
| Convex dev | `npx convex dev` |

## Architecture

### Stack
- **Frontend**: Next.js 16 App Router, React 19, TypeScript 5, Tailwind CSS v4
- **Backend**: Convex (serverless functions + database)
- **Auth**: Clerk with role-based access (admin/editor/viewer via `publicMetadata.role`)
- **UI**: shadcn/ui + Radix primitives, Lucide icons
- **Testing**: Vitest + Testing Library + jsdom (config: `vitest.config.ts`, tests in `tests/`)

### Key Directories
- `app/` — Next.js App Router pages and API routes
- `components/public/` — Public-facing components (Navigation, Hero, Footer, ScrollReveal)
- `components/ui/` — shadcn/ui base components
- `convex/` — Convex schema and server functions
- `plans/` — Architecture docs and implementation spec with phase tracking
- `middleware.ts` — Clerk auth protecting `/studio/*` and `/api/studio/*` routes

### Route Protection
- **Public**: `/`, `/blog/*`, `/videos/*`, `/events/*`, `/sign-in/*`, `/sign-up/*`, `/api/webhooks/*`
- **Protected** (admin/editor only): `/studio/*`, `/api/studio/*`

### Convex Schema (7 tables)
`users`, `content` (blog/video), `events`, `eventRsvps`, `eventQuestions`, `speakerRequests` — see `convex/schema.ts` for full definitions. User sync from Clerk happens via `convex/users.ts` createOrUpdate mutation.

### Live Events Flow
Events stream via Zoom → YouTube Live RTMP. Studio dashboard (not yet built) will handle question moderation and speaker request management.

## Design System — "Contemplative Warmth"

**This is critical**: the aesthetic is a fireside lodge, not a tech startup. Reference `STYLE_GUIDE.md` for all design decisions.

- **Color space**: oklch throughout. Ember-red accent range (hue 25-35). Theme variables in `app/globals.css`.
- **Fonts**: Playfair Display (display/headings, weight 400-500), Raleway (body), Geist Mono (code)
- **Animations**: Slow and breathing (8-12s loops). Named keyframes: `hearth-glow`, `ember-drift`, `scroll-line`, `gentle-pulse`, `float`. Never use fast/bouncy transitions.
- **Writing voice**: Poetic, warm, invitational — not promotional or corporate.

### CSS Utilities (defined in globals.css)
`.glass`, `.warm-overlay`, `.decorative-border`, `.bg-noise`, `.animate-hearth-glow`, `.animate-ember-drift`, `.animate-scroll-line`, delay classes `.delay-100` through `.delay-800`

## Implementation Status

Phase 1 (Foundation) ~80% complete. Phases 2-5 not started. See `plans/implementation-spec.md` for detailed tracking. Key pending items: Convex deployment, Clerk webhook for user sync, studio dashboard pages.

## Path Alias

`@` maps to project root (configured in tsconfig and vitest).

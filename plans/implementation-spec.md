# The Open Heart Institute - Implementation Specification

> **Status:** 🟢 Phase 1 Complete | **Last Updated:** February 2026
> 
> This document tracks implementation progress. Update checkboxes as work is completed.

---

## Quick Navigation

- [Phase 1: Foundation](#phase-1-foundation)
- [Phase 2: Content Management](#phase-2-content-management)
- [Phase 3: Events Infrastructure](#phase-3-events-infrastructure)
- [Phase 4: Live Event Features](#phase-4-live-event-features)
- [Phase 5: Polish & Launch](#phase-5-polish--launch)
- [Testing Framework](#testing-framework)

---

## Phase 1: Foundation ✅ COMPLETE

### 1.1 Project Setup & Dependencies

| Task | Status | Assignee | Notes |
|------|--------|----------|-------|
| Install Clerk dependencies | ✅ | | `@clerk/nextjs`, `@clerk/themes` |
| Install testing dependencies | ✅ | | Vitest, Testing Library, jsdom |
| Configure environment variables | ✅ | | `.env.example` created |
| Set up Convex deployment | ⬜ | | Run `npx convex dev` manually |

**Acceptance Criteria:**
- [x] All dependencies installed without errors
- [x] Environment variables documented in `.env.example`
- [ ] Convex dashboard accessible (requires manual setup)

### 1.2 Clerk Authentication

| Task | Status | Assignee | Notes |
|------|--------|----------|-------|
| Create Clerk application | ⬜ | | In Clerk dashboard (manual) |
| Configure sign-in/sign-up routes | ✅ | | `/sign-in`, `/sign-up` |
| Implement middleware protection | ✅ | | Studio routes protected |
| Set up admin user metadata | ✅ | | Role field via webhook |
| Create user sync webhook | ✅ | | Sync Clerk users to Convex |

**Acceptance Criteria:**
- [x] Sign-in/sign-up pages created
- [x] Studio routes redirect unauthenticated users
- [x] Admin role assignment via ADMIN_EMAILS env var
- [ ] User records created in Convex on first sign-in (requires Convex setup)

**Files Created:**
```
middleware.ts
app/sign-in/[[...sign-in]]/page.tsx
app/sign-up/[[...sign-up]]/page.tsx
app/api/webhooks/clerk/route.ts
components/clerk-provider.tsx
```

### 1.3 Convex Schema & Functions

| Task | Status | Assignee | Notes |
|------|--------|----------|-------|
| Create `convex/schema.ts` | ✅ | | Full data model |
| Create `convex/users.ts` | ✅ | | User queries/mutations |
| Create seed script | ⬜ | | Admin user seeding |
| Run initial migration | ⬜ | | Deploy schema |

**Acceptance Criteria:**
- [x] Schema defined with all tables
- [x] User functions created
- [ ] Schema deployed to Convex (run `npx convex dev`)
- [ ] Seed script creates admin users

**Files Created:**
```
convex/schema.ts
convex/users.ts
```

### 1.4 Core Layout & Navigation

| Task | Status | Assignee | Notes |
|------|--------|----------|-------|
| Create public navigation component | ✅ | | Logo, links, auth buttons |
| Create footer component | ✅ | | Links, copyright |
| Update root layout | ✅ | | Include Clerk provider |
| Create homepage placeholder | ✅ | | Hero section |

**Acceptance Criteria:**
- [x] Navigation displays on all public pages
- [x] Auth state shows correct buttons (Sign In / User Menu)
- [x] Responsive design works on mobile

**Files Created:**
```
components/public/Navigation.tsx
components/public/Footer.tsx
components/public/Hero.tsx
app/page.tsx (updated)
app/layout.tsx (updated)
```
```

---

## Phase 2: Content Management

### 2.1 Content Data Layer

| Task | Status | Assignee | Notes |
|------|--------|----------|-------|
| Create `convex/content.ts` | ⬜ | | CRUD operations |
| Implement slug generation | ⬜ | | Auto-generate unique slugs |
| Add pagination support | ⬜ | | Cursor-based pagination |
| Add filtering by type/status | ⬜ | | Query helpers |

**Acceptance Criteria:**
- [ ] Can create, read, update, delete content
- [ ] Slugs are unique and URL-safe
- [ ] Pagination returns correct page size

**Files to Create:**
```
convex/content.ts
```

### 2.2 Studio Content Editor

| Task | Status | Assignee | Notes |
|------|--------|----------|-------|
| Create studio layout | ⬜ | | Sidebar, protected routes |
| Build content list view | ⬜ | | Table with filters |
| Build content editor form | ⬜ | | Title, content, metadata |
| Implement rich text editor | ⬜ | | Markdown or rich text |
| Add cover image upload | ⬜ | | Convex file storage |
| Add YouTube URL field for videos | ⬜ | | Video content type |

**Acceptance Criteria:**
- [ ] Admins can create/edit blog posts
- [ ] Admins can create/edit video content
- [ ] Rich text content saves correctly
- [ ] Cover images upload and display
- [ ] YouTube videos embed correctly

**Files to Create:**
```
app/studio/layout.tsx
app/studio/page.tsx
app/studio/content/page.tsx
app/studio/content/new/page.tsx
app/studio/content/[id]/page.tsx
components/studio/StudioLayout.tsx
components/studio/Sidebar.tsx
components/studio/ContentEditor/Editor.tsx
components/studio/ContentEditor/MetadataForm.tsx
components/studio/ContentEditor/MediaUploader.tsx
```

### 2.3 Public Content Pages

| Task | Status | Assignee | Notes |
|------|--------|----------|-------|
| Build blog listing page | ⬜ | | Grid of blog cards |
| Build blog post page | ⬜ | | Full article display |
| Build video listing page | ⬜ | | Grid of video cards |
| Build video page | ⬜ | | YouTube embed + description |
| Add tag/category filtering | ⬜ | | Filter UI |

**Acceptance Criteria:**
- [ ] Blog listing shows all published posts
- [ ] Individual blog posts render rich content
- [ ] Video pages embed YouTube correctly
- [ ] Filtering works by tag/category

**Files to Create:**
```
app/blog/page.tsx
app/blog/[slug]/page.tsx
app/videos/page.tsx
app/videos/[slug]/page.tsx
components/public/ContentCard.tsx
components/public/ContentGrid.tsx
```

---

## Phase 3: Events Infrastructure

### 3.1 Events Data Layer

| Task | Status | Assignee | Notes |
|------|--------|----------|-------|
| Create `convex/events.ts` | ⬜ | | CRUD operations |
| Create `convex/rsvps.ts` | ⬜ | | RSVP management |
| Add event status transitions | ⬜ | | State machine logic |
| Implement RSVP deduplication | ⬜ | | One RSVP per email |

**Acceptance Criteria:**
- [ ] Can create, read, update, delete events
- [ ] Status transitions follow state machine
- [ ] Duplicate RSVPs are prevented

**Files to Create:**
```
convex/events.ts
convex/rsvps.ts
```

### 3.2 Studio Event Management

| Task | Status | Assignee | Notes |
|------|--------|----------|-------|
| Build events list view | ⬜ | | Table with status badges |
| Build event editor form | ⬜ | | All event fields |
| Add stream URL configuration | ⬜ | | YouTube Live URL input |
| Add interaction toggles | ⬜ | | Questions, speaker requests, RSVP |
| Implement status controls | ⬜ | | Go live, end event buttons |

**Acceptance Criteria:**
- [ ] Admins can create/edit events
- [ ] Stream URLs save correctly
- [ ] Status can be changed with controls

**Files to Create:**
```
app/studio/events/page.tsx
app/studio/events/new/page.tsx
app/studio/events/[id]/page.tsx
components/studio/EventEditor/EventForm.tsx
components/studio/EventEditor/StreamConfig.tsx
components/studio/EventEditor/InteractionSettings.tsx
```

### 3.3 Public Event Pages

| Task | Status | Assignee | Notes |
|------|--------|----------|-------|
| Build events listing page | ⬜ | | Upcoming and past events |
| Build event detail page | ⬜ | | State-aware rendering |
| Implement countdown component | ⬜ | | For scheduled events |
| Implement live player | ⬜ | | YouTube embed for live |
| Implement replay player | ⬜ | | YouTube embed for replays |
| Build RSVP form | ⬜ | | Name, email capture |

**Acceptance Criteria:**
- [ ] Events listing shows correct events
- [ ] Event page shows correct state (scheduled/live/ended)
- [ ] Countdown displays time remaining
- [ ] Live player shows when status is live
- [ ] Replay shows when event has ended
- [ ] RSVP form submits and deduplicates

**Files to Create:**
```
app/events/page.tsx
app/events/[slug]/page.tsx
components/public/EventCard.tsx
components/public/EventPage/EventHeader.tsx
components/public/EventPage/EventCountdown.tsx
components/public/EventPage/LivePlayer.tsx
components/public/EventPage/RsvpForm.tsx
```

---

## Phase 4: Live Event Features

### 4.1 Questions System

| Task | Status | Assignee | Notes |
|------|--------|----------|-------|
| Create `convex/questions.ts` | ⬜ | | Question CRUD |
| Build question submission form | ⬜ | | Public-facing form |
| Build question queue component | ⬜ | | Studio moderation |
| Implement moderation actions | ⬜ | | Approve, reject, mark answered |
| Add real-time updates | ⬜ | | Convex subscriptions |

**Acceptance Criteria:**
- [ ] Users can submit questions
- [ ] Questions appear in moderation queue
- [ ] Moderators can approve/reject questions
- [ ] Status changes reflect in real-time

**Files to Create:**
```
convex/questions.ts
components/public/EventPage/QuestionForm.tsx
components/studio/Moderation/QuestionQueue.tsx
components/studio/Moderation/ModerationActions.tsx
```

### 4.2 Speaker Requests System

| Task | Status | Assignee | Notes |
|------|--------|----------|-------|
| Create `convex/speakerRequests.ts` | ⬜ | | Request CRUD |
| Build speaker request form | ⬜ | | Public-facing form |
| Build speaker queue component | ⬜ | | Studio moderation |
| Implement moderation actions | ⬜ | | Approve, decline, mark called |
| Add invite instructions | ⬜ | | Manual Zoom invite steps |

**Acceptance Criteria:**
- [ ] Users can request to speak
- [ ] Requests appear in moderation queue
- [ ] Moderators can approve/decline requests
- [ ] Instructions for manual Zoom invite displayed

**Files to Create:**
```
convex/speakerRequests.ts
components/public/EventPage/SpeakerRequestForm.tsx
components/studio/Moderation/SpeakerQueue.tsx
```

### 4.3 Live Moderation Dashboard

| Task | Status | Assignee | Notes |
|------|--------|----------|-------|
| Build live dashboard layout | ⬜ | | Split view for queues |
| Add event status controls | ⬜ | | Go live, end event |
| Implement real-time sync | ⬜ | | Live updates for queues |
| Add quick actions | ⬜ | | One-click moderation |

**Acceptance Criteria:**
- [ ] Dashboard shows both question and speaker queues
- [ ] Status controls work correctly
- [ ] All updates appear in real-time
- [ ] Moderation actions are instant

**Files to Create:**
```
app/studio/events/[id]/live/page.tsx
components/studio/Moderation/LiveDashboard.tsx
```

---

## Phase 5: Polish & Launch

### 5.1 Security & Rate Limiting

| Task | Status | Assignee | Notes |
|------|--------|----------|-------|
| Add rate limiting to mutations | ⬜ | | Convex rate limiting |
| Implement input validation | ⬜ | | Zod schemas |
| Add CSRF protection | ⬜ | | Clerk handles this |
| Sanitize user content | ⬜ | | XSS prevention |

**Acceptance Criteria:**
- [ ] Rate limits prevent spam
- [ ] Invalid inputs are rejected
- [ ] No XSS vulnerabilities

### 5.2 SEO & Performance

| Task | Status | Assignee | Notes |
|------|--------|----------|-------|
| Add metadata to all pages | ⬜ | | Open Graph, Twitter cards |
| Implement sitemap | ⬜ | | Dynamic sitemap generation |
| Add structured data | ⬜ | | JSON-LD for content |
| Optimize images | ⬜ | | Next.js Image component |
| Add loading states | ⬜ | | Skeleton components |

**Acceptance Criteria:**
- [ ] All pages have proper meta tags
- [ ] Sitemap is accessible at `/sitemap.xml`
- [ ] Images are optimized
- [ ] Loading states show during data fetches

### 5.3 Analytics & Monitoring

| Task | Status | Assignee | Notes |
|------|--------|----------|-------|
| Add analytics integration | ⬜ | | Vercel Analytics or similar |
| Add error tracking | ⬜ | | Sentry or similar |
| Set up logging | ⬜ | | Convex logs |

**Acceptance Criteria:**
- [ ] Page views tracked
- [ ] Errors are captured and reported
- [ ] Logs are accessible

---

## Testing Framework

### Testing Stack

| Tool | Purpose | Configuration |
|------|---------|---------------|
| **Vitest** | Unit & integration tests | `vitest.config.ts` |
| **Testing Library** | React component tests | Setup in vitest config |
| **Playwright** | E2E tests | `playwright.config.ts` |
| **MSW** | API mocking | For Convex function tests |

### Test Structure

```
tests/
├── unit/
│   ├── components/
│   │   ├── public/
│   │   │   ├── ContentCard.test.tsx
│   │   │   ├── EventCard.test.tsx
│   │   │   └── QuestionForm.test.tsx
│   │   └── studio/
│   │       ├── ContentEditor.test.tsx
│   │       └── ModerationQueue.test.tsx
│   └── utils/
│       ├── slugify.test.ts
│       └── validation.test.ts
├── integration/
│   ├── content-workflow.test.ts
│   ├── event-lifecycle.test.ts
│   └── moderation-flow.test.ts
└── e2e/
    ├── blog-reading.spec.ts
    ├── event-rsvp.spec.ts
    └── studio-content.spec.ts
```

### Testing Tasks

| Task | Status | Assignee | Notes |
|------|--------|----------|-------|
| Install Vitest and Testing Library | ⬜ | | `vitest`, `@testing-library/react` |
| Configure Vitest for Next.js | ⬜ | | `vitest.config.ts` |
| Install Playwright | ⬜ | | `@playwright/test` |
| Configure Playwright | ⬜ | | `playwright.config.ts` |
| Create test utilities | ⬜ | | Custom render, mocks |
| Write unit tests for components | ⬜ | | Critical components first |
| Write integration tests for workflows | ⬜ | | Content, events |
| Write E2E tests for user flows | ⬜ | | Public + studio flows |
| Set up CI test runs | ⬜ | | GitHub Actions |

**Acceptance Criteria:**
- [ ] All tests pass locally
- [ ] Tests run in CI pipeline
- [ ] Critical user flows have E2E coverage
- [ ] Component tests cover key interactions

### Test Commands

```json
// package.json scripts
{
  "test": "vitest",
  "test:ui": "vitest --ui",
  "test:coverage": "vitest --coverage",
  "test:e2e": "playwright test",
  "test:e2e:ui": "playwright test --ui"
}
```

---

## Progress Summary

| Phase | Progress | Status |
|-------|----------|--------|
| Phase 1: Foundation | 0/16 tasks | ⬜ Not Started |
| Phase 2: Content Management | 0/17 tasks | ⬜ Not Started |
| Phase 3: Events Infrastructure | 0/16 tasks | ⬜ Not Started |
| Phase 4: Live Event Features | 0/12 tasks | ⬜ Not Started |
| Phase 5: Polish & Launch | 0/12 tasks | ⬜ Not Started |
| Testing Framework | 0/9 tasks | ⬜ Not Started |

**Total Progress:** 0 / 82 tasks (0%)

---

## Changelog

| Date | Change | Author |
|------|--------|--------|
| Feb 2026 | Initial specification created | - |

---

## Contributing

When completing a task:
1. Update the checkbox to ✅
2. Add your name to the Assignee column
3. Add any relevant notes
4. Update the Progress Summary

When adding new tasks:
1. Add to the appropriate phase section
2. Include acceptance criteria
3. List files to create/modify
4. Update the Progress Summary totals

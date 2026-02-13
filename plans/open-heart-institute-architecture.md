# The Open Heart Institute - Technical Architecture Plan

## Executive Summary

This document outlines the technical architecture for The Open Heart Institute platform—a sanctuary where people can find hope through written content, videos, and live events. The platform will serve three primary functions:

1. **Content Publishing** - Blogs and video content (YouTube embeds)
2. **Live Events** - Streaming with moderated Q&A and speaker requests
3. **Admin Studio** - Content management and live event moderation

---

## Technology Stack

| Layer | Technology | Purpose |
|-------|------------|---------|
| Frontend | Next.js 16 + React 19 | App Router, Server Components |
| Styling | Tailwind CSS 4 + shadcn/ui | Custom warm sanctuary theme |
| Auth | Clerk | Authentication with admin roles |
| Database | Convex | Real-time data, functions, file storage |
| Video | YouTube | Video hosting and live streaming |
| Live Events | Zoom → YouTube Live | Backstage + public streaming |

---

## Data Model Design

### Convex Schema Overview

```typescript
// convex/schema.ts

export default defineSchema({
  // ============================================
  // USERS & AUTHENTICATION
  // ============================================
  
  users: v.table({
    // Clerk user ID for auth linkage
    clerkId: v.string(),
    // Display profile
    name: v.string(),
    email: v.string(),
    imageUrl: v.optional(v.string()),
    // Role: "admin" | "editor" | "viewer"
    role: v.string(),
    // Timestamps
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_clerkId", ["clerkId"])
    .index("by_email", ["email"]),

  // ============================================
  // CONTENT - BLOGS & VIDEOS
  // ============================================
  
  content: v.table({
    // Content type
    type: v.string(), // "blog" | "video"
    // Core fields
    title: v.string(),
    slug: v.string(),
    excerpt: v.optional(v.string()),
    content: v.optional(v.string()), // Rich text/Markdown for blogs
    // Media
    coverImage: v.optional(v.string()),
    videoUrl: v.optional(v.string()), // YouTube URL for videos
    // Organization
    tags: v.optional(v.array(v.string())),
    category: v.optional(v.string()),
    // Publishing
    status: v.string(), // "draft" | "published" | "archived"
    publishedAt: v.optional(v.number()),
    // Author
    authorId: v.id("users"),
    // Timestamps
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_slug", ["slug"])
    .index("by_type", ["type"])
    .index("by_status", ["status"])
    .index("by_type_and_status", ["type", "status"])
    .index("by_author", ["authorId"])
    .index("by_publishedAt", ["publishedAt"]),

  // ============================================
  // EVENTS
  // ============================================
  
  events: v.table({
    // Core
    title: v.string(),
    slug: v.string(),
    description: v.optional(v.string()),
    // Scheduling
    startAt: v.number(),
    endAt: v.optional(v.number()),
    // Status
    status: v.string(), // "draft" | "scheduled" | "live" | "ended" | "archived"
    // Format
    format: v.string(), // "broadcast" | "guided-qa" | "circle"
    // Streaming
    streamUrl: v.optional(v.string()), // YouTube Live URL
    replayUrl: v.optional(v.string()), // YouTube replay URL
    // Interaction settings
    allowQuestions: v.boolean(),
    allowSpeakerRequests: v.boolean(),
    allowRsvp: v.boolean(),
    // Media
    coverImage: v.optional(v.string()),
    // Host
    hostIds: v.array(v.id("users")),
    // Timestamps
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_slug", ["slug"])
    .index("by_status", ["status"])
    .index("by_startAt", ["startAt"]),

  // ============================================
  // EVENT INTERACTIONS
  // ============================================
  
  eventRsvps: v.table({
    eventId: v.id("events"),
    name: v.string(),
    email: v.string(),
    createdAt: v.number(),
  })
    .index("by_event", ["eventId"])
    .index("by_event_and_email", ["eventId", "email"]),

  eventQuestions: v.table({
    eventId: v.id("events"),
    // Question content
    question: v.string(),
    name: v.optional(v.string()),
    email: v.optional(v.string()),
    // Status
    status: v.string(), // "new" | "approved" | "rejected" | "answered"
    // Timestamps
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_event", ["eventId"])
    .index("by_event_and_status", ["eventId", "status"]),

  speakerRequests: v.table({
    eventId: v.id("events"),
    // Request content
    name: v.string(),
    email: v.string(),
    topic: v.string(),
    context: v.optional(v.string()),
    // Status
    status: v.string(), // "pending" | "approved" | "declined" | "called"
    // Timestamps
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_event", ["eventId"])
    .index("by_event_and_status", ["eventId", "status"]),
});
```

### Entity Relationship Diagram

```mermaid
erDiagram
    users ||--o{ content : authors
    users ||--o{ events : hosts
    events ||--o{ eventRsvps : has
    events ||--o{ eventQuestions : receives
    events ||--o{ speakerRequests : receives
    
    users {
        id _id
        string clerkId
        string name
        string email
        string role
        number createdAt
    }
    
    content {
        id _id
        string type
        string title
        string slug
        string status
        id authorId
    }
    
    events {
        id _id
        string title
        string slug
        string status
        string format
        number startAt
        boolean allowQuestions
        boolean allowSpeakerRequests
    }
    
    eventQuestions {
        id _id
        id eventId
        string question
        string status
    }
    
    speakerRequests {
        id _id
        id eventId
        string name
        string topic
        string status
    }
```

---

## Application Routes

### Public Routes

| Route | Purpose | Key Features |
|-------|---------|--------------|
| `/` | Homepage | Hero, featured content, upcoming events |
| `/blog` | Blog listing | Paginated blog posts, filter by tag/category |
| `/blog/[slug]` | Blog post | Full article with rich content |
| `/videos` | Video listing | Grid of video content |
| `/videos/[slug]` | Video page | YouTube embed with description |
| `/events` | Events listing | Upcoming and past events |
| `/events/[slug]` | Event page | Live stream, Q&A, RSVP |

### Studio Routes (Admin Only)

| Route | Purpose | Key Features |
|-------|---------|--------------|
| `/studio` | Dashboard | Overview, quick actions |
| `/studio/content` | Content management | List all content, create new |
| `/studio/content/new` | Create content | Blog/video editor |
| `/studio/content/[id]` | Edit content | Full editor |
| `/studio/events` | Event management | List all events, create new |
| `/studio/events/new` | Create event | Event form |
| `/studio/events/[id]` | Edit event | Event editor |
| `/studio/events/[id]/live` | Live moderation | Q&A and speaker request queues |

---

## Page Structure Diagram

```mermaid
flowchart TB
    subgraph Public[Public Pages]
        Home[Home]
        BlogList[Blog Listing]
        BlogPost[Blog Post]
        VideoList[Video Listing]
        VideoPost[Video Page]
        EventList[Events Listing]
        EventPage[Event Page]
    end
    
    subgraph Studio[Studio - Admin]
        Dashboard[Dashboard]
        ContentMgmt[Content Management]
        ContentEditor[Content Editor]
        EventMgmt[Event Management]
        EventEditor[Event Editor]
        LiveModeration[Live Moderation]
    end
    
    subgraph EventStates[Event Page States]
        Scheduled[Scheduled State<br/>Countdown + RSVP]
        Live[Live State<br/>Stream + Q&A]
        Ended[Ended State<br/>Replay + Archive]
    end
    
    Home --> BlogList
    Home --> VideoList
    Home --> EventList
    BlogList --> BlogPost
    VideoList --> VideoPost
    EventList --> EventPage
    
    EventPage --> Scheduled
    EventPage --> Live
    EventPage --> Ended
    
    Dashboard --> ContentMgmt
    Dashboard --> EventMgmt
    ContentMgmt --> ContentEditor
    EventMgmt --> EventEditor
    EventEditor --> LiveModeration
```

---

## Clerk Authentication Setup

### Role-Based Access Control

```typescript
// Clerk user metadata structure
interface UserPublicMetadata {
  role: 'admin' | 'editor' | 'viewer';
}

// Admin emails (configured in Clerk)
const ADMIN_EMAILS = [
  // Dave, Brian, Pat's emails
];

// Middleware protection
const studioRoutes = ['/studio'];
const apiStudioRoutes = ['/api/studio'];
```

### Middleware Configuration

```typescript
// middleware.ts
import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';

const isStudioRoute = createRouteMatcher('/studio(.*)');

export default clerkMiddleware(async (auth, req) => {
  if (isStudioRoute(req)) {
    const { sessionClaims } = await auth();
    const role = sessionClaims?.publicMetadata?.role;
    
    if (!role || !['admin', 'editor'].includes(role)) {
      return Response.redirect(new URL('/', req.url));
    }
  }
});

export const config = {
  matcher: ['/((?!.*\\..*|_next).*)', '/', '/(api|trpc)(.*)'],
};
```

---

## Event Page State Machine

```mermaid
stateDiagram-v2
    [*] --> Draft: Create Event
    Draft --> Scheduled: Publish
    Scheduled --> Live: Start Stream
    Live --> Ended: End Stream
    Ended --> Archived: Archive
    Ended --> [*]
    
    state Live {
        [*] --> Broadcasting
        Broadcasting --> QandA: Enable Q&A
        QandA --> Broadcasting: Disable Q&A
        Broadcasting --> GuidedQA: Enable Speaker Requests
        GuidedQA --> Broadcasting: Disable Speaker Requests
    }
```

---

## Live Event Flow

```mermaid
sequenceDiagram
    participant Host
    participant Zoom
    participant YouTube
    participant Site
    participant Audience
    participant Moderator
    
    Note over Host,Moderator: Pre-Event (T-30)
    Host->>Zoom: Start Zoom meeting
    Zoom->>YouTube: RTMP Stream
    Host->>Site: Set status = live
    Site->>Audience: Show live player
    
    Note over Audience,Moderator: During Event
    Audience->>Site: Submit question
    Site->>Moderator: Queue in dashboard
    Moderator->>Site: Approve question
    Moderator->>Host: Relay question
    
    opt Guided Q&A
        Audience->>Site: Request to speak
        Site->>Moderator: Queue request
        Moderator->>Audience: Approve + manual Zoom invite
    end
    
    Note over Host,Site: Post-Event
    Host->>Zoom: End meeting
    Host->>Site: Set status = ended
    Host->>Site: Add replay URL
    Site->>Audience: Show replay
```

---

## Component Architecture

### Public Components

```
components/
├── public/
│   ├── Hero.tsx              # Homepage hero section
│   ├── ContentCard.tsx       # Blog/video card
│   ├── ContentGrid.tsx       # Grid layout for content
│   ├── EventCard.tsx         # Event preview card
│   ├── EventPage/
│   │   ├── EventHeader.tsx
│   │   ├── EventCountdown.tsx
│   │   ├── LivePlayer.tsx    # YouTube embed wrapper
│   │   ├── QuestionForm.tsx
│   │   ├── SpeakerRequestForm.tsx
│   │   └── RsvpForm.tsx
│   └── Navigation.tsx
```

### Studio Components

```
components/
├── studio/
│   ├── StudioLayout.tsx      # Admin layout wrapper
│   ├── Sidebar.tsx           # Navigation sidebar
│   ├── ContentEditor/
│   │   ├── Editor.tsx        # Rich text editor
│   │   ├── MediaUploader.tsx
│   │   └── MetadataForm.tsx
│   ├── EventEditor/
│   │   ├── EventForm.tsx
│   │   ├── StreamConfig.tsx
│   │   └── InteractionSettings.tsx
│   └── Moderation/
│       ├── QuestionQueue.tsx
│       ├── SpeakerQueue.tsx
│       └── ModerationActions.tsx
```

---

## Implementation Phases

### Phase 1: Foundation
- [ ] Set up Clerk authentication
- [ ] Create Convex schema and seed admin users
- [ ] Build public layout and navigation
- [ ] Implement homepage with placeholder content

### Phase 2: Content Management
- [ ] Build blog CRUD operations
- [ ] Create content editor for blogs
- [ ] Implement video content type with YouTube embeds
- [ ] Build public blog and video listing pages
- [ ] Create individual content pages

### Phase 3: Events Infrastructure
- [ ] Create event CRUD operations
- [ ] Build event editor in studio
- [ ] Implement public event listing
- [ ] Build event page with state management
- [ ] Add RSVP functionality

### Phase 4: Live Event Features
- [ ] Implement question submission system
- [ ] Build moderation dashboard
- [ ] Add speaker request functionality
- [ ] Create live status management
- [ ] Implement replay handling

### Phase 5: Polish & Launch
- [ ] Add rate limiting for submissions
- [ ] Implement SEO optimization
- [ ] Add analytics integration
- [ ] Performance optimization
- [ ] Testing and bug fixes

---

## Security Considerations

### Rate Limiting
- Question submissions: 5 per minute per IP
- Speaker requests: 2 per event per email
- RSVP: 1 per event per email (deduped)

### Content Validation
- Sanitize all user-submitted content
- Validate YouTube URLs
- Strip HTML from question/request fields

### Access Control
- Studio routes protected by Clerk middleware
- Role-based permissions on all mutations
- No public exposure of emails or RSVP lists

---

## File Storage Strategy

For MVP, use Convex file storage for:
- Blog cover images
- Event cover images
- Author avatars (if not using Clerk)

YouTube handles all video storage and streaming.

---

## Environment Variables

```env
# Clerk
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up

# Convex
CONVEX_DEPLOYMENT=
NEXT_PUBLIC_CONVEX_URL=

# Admin emails (comma-separated)
ADMIN_EMAILS=dave@...,brian@...,pat@...
```

---

## Next Steps

1. **Review this plan** with the team
2. **Approve or request changes** to the architecture
3. **Switch to Code mode** to begin implementation
4. **Start with Phase 1** - Clerk + Convex schema setup

---

*Document created: February 2026*
*Last updated: February 2026*

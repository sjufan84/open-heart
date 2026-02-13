import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
    // ============================================
    // USERS & AUTHENTICATION
    // ============================================

    users: defineTable({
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

    content: defineTable({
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

    events: defineTable({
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
        // Hosts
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

    eventRsvps: defineTable({
        eventId: v.id("events"),
        name: v.string(),
        email: v.string(),
        createdAt: v.number(),
    })
        .index("by_event", ["eventId"])
        .index("by_event_and_email", ["eventId", "email"]),

    eventQuestions: defineTable({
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

    speakerRequests: defineTable({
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

# The Open Heart Institute — Style Guide

A design and development reference for maintaining visual and tonal consistency across the site. This document captures the aesthetic direction, color system, typography, animation philosophy, and component patterns established for the project.

---

## Aesthetic Direction

**Concept**: "Contemplative Warmth" — the feeling of stepping out of a storm into a candlelit room. A fireside lodge, not a tech startup. An illuminated manuscript, not a SaaS landing page.

**Core metaphor**: The hearth. Warmth emanating from glowing embers. The site should feel like a place you want to linger — quiet, warm, unhurried.

**What to avoid**:
- Generic startup/SaaS patterns (gradient badges, bouncy animations, skeleton card grids)
- Bright, saturated "call to action" buttons
- Snappy, playful micro-interactions — this is a contemplative space
- Floating Lucide icons used as decoration
- Cookie-cutter component layouts

**What to embrace**:
- Generous negative space that invites stillness
- Slow, breathing animations (8-12s cycles, not 0.3s bounces)
- Ornamental flourishes over tech-UI patterns
- Poetic, literary language over marketing copy
- Editorial layouts over uniform grids
- Warmth in every detail — colors, language, pacing

---

## Color System

All colors use the **oklch** color space. The palette centers on the **ember-red** range (oklch hue ~25-35) — the color of glowing coals, terracotta, and warm earth. Avoid drifting toward yellow/gold (hue 50+) or cool blues/purples.

### Light Mode — "Warm Sanctuary"

| Token | Value | Description |
|---|---|---|
| `--background` | `oklch(0.98 0.005 75)` | Warm cream |
| `--foreground` | `oklch(0.25 0.02 25)` | Deep warm brown |
| `--primary` | `oklch(0.45 0.15 25)` | Terracotta |
| `--accent` | `oklch(0.52 0.14 28)` | Warm burgundy |
| `--muted` | `oklch(0.94 0.01 60)` | Warm gray |
| `--muted-foreground` | `oklch(0.50 0.02 30)` | Muted warm brown |
| `--card` | `oklch(1 0.002 75)` | Pure warm white |
| `--secondary` | `oklch(0.92 0.02 50)` | Soft sand |
| `--border` | `oklch(0.88 0.02 50)` | Warm sand border |

### Dark Mode — "Deep Night Sanctuary"

| Token | Value | Description |
|---|---|---|
| `--background` | `oklch(0.15 0.02 260)` | Deep navy night |
| `--foreground` | `oklch(0.92 0.01 60)` | Warm moonlight |
| `--primary` | `oklch(0.68 0.16 30)` | Warm ember red |
| `--accent` | `oklch(0.62 0.14 28)` | Deep rose |
| `--muted` | `oklch(0.25 0.025 260)` | Deep night |
| `--muted-foreground` | `oklch(0.72 0.02 40)` | Soft warm gray |
| `--card` | `oklch(0.20 0.025 260)` | Soft night blue |
| `--secondary` | `oklch(0.28 0.03 260)` | Muted night |
| `--border` | `oklch(0.30 0.025 260)` | Night border |

### Custom Tokens

| Token | Light | Dark | Purpose |
|---|---|---|---|
| `--warmth` | `oklch(0.60 0.18 30)` | `oklch(0.72 0.17 32)` | Warm ember accent |
| `--sanctuary` | `oklch(0.35 0.10 25)` | `oklch(0.78 0.10 28)` | Deep burgundy / soft rose |
| `--glow` | `oklch(0.70 0.16 30 / 0.35)` | `oklch(0.75 0.16 30 / 0.25)` | Radial glow effects |

### Hero-Specific Colors (always dark, theme-independent)

The hero section represents "the cold outside" and uses hardcoded dark values regardless of theme:

| Element | Value | Notes |
|---|---|---|
| Background | `oklch(0.10 0.015 30)` | Deep warm charcoal |
| Vignette center | `oklch(0.13 0.02 32)` | Slightly lighter core |
| Vignette edge | `oklch(0.07 0.015 25)` | Near-black edges |
| Hearth glow | `oklch(0.62 0.16 32)` | Ember-red radial |
| Heading text | `oklch(0.95 0.008 35)` | Near-white with warm tint |
| Italic accent ("The Cold") | `oklch(0.80 0.14 30)` | Warm rose-red |
| Body text | `oklch(0.75 0.025 35)` | Readable warm gray |
| Ornamental lines | `oklch(0.70 0.14 33 / 0.50)` | Semi-transparent ember |

### Color Guidelines

- **Hue range**: Stay within oklch hue 25-35 for all warm accent colors. This is the ember/terracotta zone.
- **Never use**: Pure blue, purple, or green as accent colors. The dark mode background uses navy (hue 260) for contrast, but all interactive/accent colors stay warm.
- **Opacity**: Use oklch alpha for layered effects. Prefer `0.20-0.50` opacity for decorative glows, `0.60-0.85` for text/UI on dark backgrounds.
- **Contrast**: Muted text on dark backgrounds should be at least `0.72` lightness. On light backgrounds, at least `0.50` lightness.

---

## Typography

### Font Stack

| Role | Font | Variable | Usage |
|---|---|---|---|
| Display | **Playfair Display** | `--font-display` | Headings, pull quotes, section titles. Use `font-display` class. |
| Body / Sans | **Raleway** | `--font-sans` | Body text, UI elements, navigation. Default sans-serif. |
| Mono | **Geist Mono** | `--font-geist-mono` | Code blocks, technical content only. |

### Typography Guidelines

- **Headings**: Use Playfair Display (`font-display`). Keep weight at `normal` (400) or `medium` (500) — avoid bold. The font's serifs carry enough visual weight.
- **Italic for emphasis**: Use Playfair italic for emotionally important words (e.g., "The Cold", "dark and divided"). This is a signature pattern.
- **Body text**: Raleway at `font-light` (300) for hero/atmospheric contexts, regular weight (400) for content sections.
- **Tracking**: Use wide letter-spacing (`tracking-[0.2em]` to `tracking-[0.4em]`) for small uppercase labels and section markers. Tight tracking (`tracking-tight` or `tracking-[-0.01em]`) for large display headings.
- **Line height**: Generous — `leading-relaxed` (1.625) minimum for body, `leading-snug` (1.375) for display headings.
- **Size scale**: Hero headings go up to `text-[5.25rem]`. Section headings use `text-3xl` to `text-5xl`. Body is `text-base` to `text-lg`.

---

## Animation Philosophy

Animations should feel like **breathing**, not bouncing. Everything is slow, meditative, and organic.

### Timing Guidelines

| Context | Duration | Easing |
|---|---|---|
| Page entrance / hero reveal | 2000-2500ms | `ease-out` |
| Scroll-triggered reveals | 1200-1400ms | `ease-out` |
| Hover state transitions | 500-700ms | default ease |
| Atmospheric loops (glows) | 8000-12000ms | `ease-in-out` |
| Particle effects (embers) | 7000-15000ms | `ease-out` |

### Available Animations

| Class | Duration | Description |
|---|---|---|
| `.animate-hearth-glow` | 8s | Breathing glow for fire/warmth effects. Scales and fades. |
| `.animate-hearth-glow-slow` | 12s | Slower variant for secondary/inner glows. |
| `.animate-ember-drift` | 8s (customizable via style) | Particles drifting upward. Fade in, drift, shrink, fade out. |
| `.animate-scroll-line` | 3s | Gentle pulse for the scroll indicator line. |
| `.animate-gentle-pulse` | 4s | Soft opacity + scale pulse for icons/logos. |
| `.animate-float` | 6s | Gentle vertical float (use sparingly). |
| `.animate-glow-pulse` | 3s | Box-shadow glow pulse using `--glow` variable. |
| `.animate-fade-in-up` | 0.8s | One-shot fade + slide up. |
| `.animate-shimmer` | 3s | Horizontal shimmer highlight sweep. |

### Stagger Delays

Classes `.delay-100` through `.delay-800` (in 100ms increments) for staggered entrance sequences.

### ScrollReveal Component

`components/public/ScrollReveal.tsx` — a client component that uses IntersectionObserver to fade children in as they enter the viewport.

```tsx
<ScrollReveal delay={200}>
    <div>Content fades in when scrolled into view</div>
</ScrollReveal>
```

Props:
- `children`: ReactNode
- `className`: optional additional classes
- `delay`: ms delay before triggering (default 0)

Uses `threshold: 0.12`, `duration-[1400ms]`, `ease-out`, translate-y from 8px.

---

## Decorative Patterns

### Ornamental Section Headers

Every major section uses this pattern — a centered label flanked by gradient lines:

```tsx
<div className="flex items-center justify-center gap-4 mb-8">
    <div className="h-px w-16 bg-gradient-to-r from-transparent to-border" />
    <span className="text-[10px] tracking-[0.4em] uppercase text-muted-foreground/60">
        Section Name
    </span>
    <div className="h-px w-16 bg-gradient-to-l from-transparent to-border" />
</div>
```

### Ornamental Dividers (with icon)

Used between content blocks. Small diamond, flame, or rotated square:

```tsx
{/* Diamond divider */}
<div className="flex items-center justify-center gap-3">
    <div className="h-px w-10 bg-border/50" />
    <div className="w-1.5 h-1.5 rotate-45 bg-primary/30" />
    <div className="h-px w-10 bg-border/50" />
</div>

{/* Flame divider */}
<div className="flex items-center justify-center gap-3">
    <div className="h-px w-14 bg-[oklch(0.65_0.14_32/0.40)]" />
    <svg className="w-4 h-4 text-primary/30" viewBox="0 0 20 20" fill="currentColor">
        <path d="M10 2.5c-1 1.5-5 5.5-5 9a5 5 0 0 0 10 0c0-3.5-4-7.5-5-9z" />
    </svg>
    <div className="h-px w-14 bg-[oklch(0.65_0.14_32/0.40)]" />
</div>
```

### Flame SVG Icon

The flame/teardrop is the site's primary decorative icon (not hearts or sparkles):

```tsx
<svg viewBox="0 0 20 20" fill="currentColor">
    <path d="M10 2.5c-1 1.5-5 5.5-5 9a5 5 0 0 0 10 0c0-3.5-4-7.5-5-9z" />
</svg>
```

### Typographic Symbols

For content card accents, use Unicode symbols rather than icon libraries:
- `✦` (four-pointed star)
- `◈` (diamond with dot)
- `❋` (heavy eight-pointed asterisk)

### Noise/Grain Texture

Apply `.bg-noise` with low opacity for atmospheric depth:

```tsx
<div className="absolute inset-0 opacity-[0.035] mix-blend-overlay pointer-events-none bg-noise" />
```

### Glass Effect

```tsx
<div className="glass rounded-xl p-6">...</div>
```

### Gradient Border

```tsx
<div className="decorative-border rounded-xl p-6">...</div>
```

---

## Component Patterns

### Cards

Cards should be text-forward, not image-heavy. Use subtle borders, generous padding, and warm hover states:

```tsx
<a className="group block p-8 rounded-2xl border border-border/60 hover:border-primary/30 bg-card/50 hover:bg-card transition-all duration-500">
    <div className="text-2xl text-primary/50 group-hover:text-primary/80 transition-colors duration-500 mb-5">
        ✦
    </div>
    <h3 className="font-display text-xl font-medium text-foreground mb-3 tracking-tight">
        Title
    </h3>
    <p className="text-sm text-muted-foreground leading-relaxed mb-5">
        Description text
    </p>
    <span className="text-[11px] tracking-[0.2em] uppercase text-primary/60 group-hover:text-primary transition-colors duration-500">
        Label →
    </span>
</a>
```

### Atmospheric Sections

Sections that need warmth use layered radial gradients with the `--glow` variable:

```tsx
<section className="py-28 px-6 relative overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-b from-muted/20 via-muted/40 to-muted/20" />
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[radial-gradient(ellipse_at_center,_var(--glow),_transparent_70%)] opacity-30" />
    <div className="relative">
        {/* Content */}
    </div>
</section>
```

### Pull Quotes

Large italic Playfair Display with proper quote marks:

```tsx
<blockquote className="font-display text-2xl sm:text-3xl md:text-4xl font-normal text-foreground/90 leading-snug italic max-w-2xl mx-auto">
    &ldquo;Quote text here.&rdquo;
</blockquote>
<cite className="block mt-4 text-sm text-muted-foreground not-italic tracking-wide">
    &mdash; Attribution
</cite>
```

---

## Writing Voice

The site's copy should feel like a **warm invitation**, not a sales pitch.

### Do
- "Come sit by the fire"
- "A sanctuary for all seekers"
- "Stories, reflections, and wisdom from fellow travelers"
- "Whatever path you walk, may you never walk it alone."

### Don't
- "Sign up now for exclusive access!"
- "Check out our latest content"
- "Join 10,000+ members"
- "Get started today"

### Principles
- **Poetic over promotional**: Write like you're composing a blessing, not ad copy.
- **Inclusive language**: "All seekers", "all walks of life", "fellow travelers". Never exclusionary.
- **Metaphor of the journey**: The path, the cold, the fire, the light. These recur throughout.
- **Quiet confidence**: No exclamation points. No urgency. The warmth speaks for itself.

---

## Tech Stack Reference

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4, oklch color space |
| Components | shadcn/ui (Radix primitives) |
| Fonts | Google Fonts via `next/font` |
| Auth | Clerk |
| Backend | Convex |
| Theme | `next-themes` with `.dark` class variant |

### File Structure (public-facing)

```
components/public/
  Navigation.tsx    — Fixed header with scroll-aware background
  Hero.tsx          — Full-viewport immersive entrance (always dark)
  Footer.tsx        — Site footer with links and brand
  ScrollReveal.tsx  — IntersectionObserver scroll animation wrapper
app/
  page.tsx          — Home page (server component, imports client wrappers)
  globals.css       — Theme variables, animations, utility classes
  layout.tsx        — Root layout with font loading and providers
```

---

## Checklist for New Pages/Components

1. Does it use `font-display` (Playfair Display) for headings?
2. Are accent colors in the ember-red range (hue 25-35)?
3. Are animations slow and breathing (500ms+ for transitions, 8s+ for loops)?
4. Does it use ornamental dividers instead of generic separators?
5. Is the copy warm and invitational, not promotional?
6. Does it work in both light and dark modes?
7. Does it use `ScrollReveal` for below-the-fold content?
8. Are cards text-forward with subtle borders, not image-heavy skeletons?
9. Is there generous whitespace / padding (`py-20` minimum for sections)?
10. Does it avoid generic patterns (Lucide icons as decoration, gradient badges, bounce animations)?

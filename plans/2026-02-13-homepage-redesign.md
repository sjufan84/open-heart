# Homepage Redesign — "Already Home"

**Date**: 2026-02-13
**Status**: Approved

## Design Direction

Replace the current dark-hero + sectioned landing page with a warm, intimate, typography-driven experience. The page should feel like arriving somewhere safe — not a brand presentation, but a living room with the door left open.

**Core feeling**: The relief of coming in from the cold. Already home. No darkness to scroll through — you're just here.

**What we're removing**:
- Dark full-viewport hero section
- Ornamental section headers with flanking gradient lines
- Card grids with symbols and hover effects
- Pull quotes with attributions
- Marketing-style event cards
- Grand mission statement section
- Closing benediction blockquote
- The dark-to-light transition gradient

**What replaces it**: Four quiet moments that flow as one continuous page.

---

## Page Structure

### 1. The Opening (viewport height)

- Warm cream background. No hero, no image, no darkness.
- Navigation present but light/transparent.
- Centered vertically: a single line in Playfair Display italic, ~text-3xl to text-5xl.
  - Candidate lines: "You don't have to carry it alone." / "The door was always open."
- Below: small flame icon at ~25% opacity.
- Below that: "The Open Heart Institute" in Raleway, quiet and small.
- No CTA, no tagline, no "Learn More."
- Slow fade-in: 2-2.5s ease-out.
- Optional: subtle scroll-line indicator at bottom.

### 2. The Unfolding (personal welcome)

- Short first-person paragraph from the founders. Not a mission statement — a personal welcome.
- Narrow column (max-w-xl), reads like a letter.
- Example copy: "We started this place because we know what it feels like to search — for meaning, for belonging, for something true in a noisy world. Open Heart isn't a program or a platform. It's a table with empty chairs. You're welcome at it."
- Gentle pause (breathing room + small diamond divider).
- "What you'll find here" — small uppercase tracked label.
- Three items stacked vertically (not a card grid):
  - **Stories & Reflections** — one sentence description, links to /blog
  - **Conversations** — one sentence description, links to /videos
  - **Gatherings** — one sentence description, links to /events
- No icons, no symbols, no hover effects beyond subtle color warmth.

### 3. Something Alive (recent content)

- Small ornamental label: "Recently shared"
- One or two actual blog post previews from Convex (title, first line, date).
- Styled like journal entries — no card borders, no shadows.
- If no content exists yet: italic placeholder — "Stories are coming. We're gathering them now."
- Same treatment for upcoming events if any exist; otherwise omit.
- Intentionally sparse. Proof of life, not a content showcase.

### 4. The Close

- A single closing line in the same quiet register as the opening.
  - Candidate: "Whatever you're carrying, you can set it down here."
- Founders' names below: "Dave, Brian & Pat" — small, warm, like signing a letter.
- Footer.

---

## Technical Notes

- Remove `Hero.tsx` component (or repurpose significantly).
- The opening section is a client component for the fade-in animation.
- "Something Alive" section needs Convex queries for recent blog posts / events.
  - If content tables aren't populated yet, render graceful placeholder.
- Keep ScrollReveal for below-the-fold sections (The Unfolding, Something Alive, The Close).
- All existing CSS utilities, animations, and theme variables remain valid.
- Navigation and Footer components unchanged.

## Files Affected

- `app/page.tsx` — full rewrite
- `components/public/Hero.tsx` — remove or gut
- Possibly new: `components/public/OpeningLine.tsx` (client component for fade-in)

# Design C — "Atlas"

Immersive, travel-site structure. Built from reference 4 (Wanderlust: full
bleed cliff photo, left headline in a display serif, glass booking panel on
the right with tabs and fields, popular destination cards, four feature
badges, stats row).

## Hypothesis

Putting a working estimator in the first screen (where Wanderlust puts its
flight search) raises WhatsApp sends. Expect: more estimator interactions,
shorter time-to-first-CTA.

## Tokens

| Token | Value |
|-------|-------|
| bg | #0b1116 (page), glass panels rgba(16,24,32,.72) with 1 px rgba(255,255,255,.12) border, blur 20 px |
| ink | #f1f5f9, #94a3b8 muted |
| accent | #5eead4 (teal-mint) for buttons and active states, #fbbf24 for ratings/accuracy |
| display font | Fraunces 400/600 italic for headlines, 52–80 px |
| body font | Inter 400/500/600 |
| radius | 16–20 px panels, 12 px cards, 999 pills |

## Layout and section order

1. **Navbar** (transparent over hero): logo, links, search icon, "EN", teal "Plan a survey" pill.
2. **Hero** (100vh): photos.valley full-bleed with dark gradient. Left: eyebrow "THE SITE IS WAITING" with a teal line, headline "Surveys That Hold Up In Court." (Fraunces), sub, two CTAs ("Explore services" teal, "Watch flythrough" play icon). Right: glass **quote panel** = the estimator, compact: tabs DGPS / Drone / Cadastral / Forest, "From" location field, acres field, terrain select, dates-style row showing days and rupees, teal "Send to WhatsApp" button.
3. **Popular services** row under hero: horizontal card carousel (6 cards with photo, title, accuracy badge like a rating ⭐ 4.8).
4. **Four badges**: Govt. contractor, 24/7 field support, BLRO compliant, DGCA pilots. In a glass bar.
5. **Stats** row: 10+, ±8 mm, 1.2 cm, 24 h.
6. **Services** full grid (all eight) with filter pills.
7. **Full estimator** (detailed version with deliverables) in a glass two-column card.
8. **Fleet**: four cards with photo header.
9. **Vision**: mountains photo (photos.mountains) with mission + S.P.D + milestones.
10. **Why us**: six glass tiles.
11. **Contact**: form + office card.
12. **Footer**.

## Motion

- Hero panel slides in from the right (x: 40 → 0, 0.7 s).
- Carousel scroll-snap with arrow buttons.
- Dashed "route" SVG line drawn across the hero from a map pin to the panel (path-length animation).

## Copy angle

Destination-style: "Where to next?" becomes "Where is the site?".

## What to measure

- Hero-panel WhatsApp sends vs full-estimator sends.
- Carousel card clicks.

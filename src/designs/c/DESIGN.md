# Design C — "Atlas"

Immersive, travel-site structure, in a realistic field palette: slate charcoal, warm off-white and survey-flag orange (the colour of boundary pegs and hi-vis tape). No neon, no glass blur. Built from reference 4 (Wanderlust: full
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
| bg | #161b20 (page), solid panels #1f262d with 1 px rgba(255,255,255,.10) border and a deep drop shadow; no blur, no glow |
| ink | #ece7df warm off-white, #9aa3ad muted |
| accent | #e8732a survey-flag orange for buttons, eyebrows and active states; #d9a441 brass for ratings |
| display font | Barlow 700, upright, tracking -0.01em, 48–72 px |
| body font | IBM Plex Sans 400/500/600 |
| radius | 16–20 px panels, 12 px cards, 999 pills |

## Layout and section order

1. **Navbar** (transparent over hero): logo, links, search icon, "EN", teal "Plan a survey" pill.
2. **Hero** (100vh): photos.powerLines (sunset over transmission lines) full-bleed with dark gradient. Left: eyebrow "THE SITE IS WAITING" with an orange line, headline "Surveys That Hold Up In Court." (Barlow), sub, two CTAs ("Explore services" orange, "Call +91 94751 17744" outline). Right: glass **quote panel** = the estimator, compact: tabs DGPS / Drone / Cadastral / Forest, "From" location field, acres field, terrain select, dates-style row showing days and rupees, orange "Send to WhatsApp" button.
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
- No decorative route line.

## Copy angle

Destination-style: "Where to next?" becomes "Where is the site?".

## What to measure

- Hero-panel WhatsApp sends vs full-estimator sends.
- Carousel card clicks.

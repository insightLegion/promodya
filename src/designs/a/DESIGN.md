# Design A — "Quarry"

Dark industrial editorial. Built from reference 1 (Phoenix Estimations mining
poster: top-down aerial of yellow machinery on black earth, giant condensed
uppercase type in sand) and reference 2 (ABISH: "Built on Trust. Since 2004.",
thin crosshair grid lines over a dark site photo, gold-to-white gradient word).

## Hypothesis

Heavy-industry and infrastructure buyers (mining estates, NHAI contractors,
airport authorities) trust a brand that looks like their own sector: dark,
heavy, unornamented, confident. Expect: longer time on page from corporate
visitors, higher phone-call rate than WhatsApp rate.

## Tokens

| Token | Value |
|-------|-------|
| bg | #0e0e0e (page), #161616 (cards), #1f1f1f (lines) |
| ink | #e8dfcf (sand), #a89f8f (muted sand) |
| accent | #c9a24a (gold), gradient #d8b86a → #fff for one word per section |
| alert | #f2c230 (machinery yellow, used sparingly for CTA) |
| display font | Bebas Neue, uppercase, tracking 0.02em, sizes 96–180 px |
| body font | Manrope 400/600, 15–17 px, line-height 1.6 |
| mono | JetBrains Mono for accuracies and coordinates |
| radius | 0 (sharp) except pills at 999 |
| grid lines | 1 px rgba(232,223,207,.12) crosshair lines on hero and vision sections |

## Layout and section order

1. **Top bar**: logo (white box), "ESTD 2014" seal, phone, yellow "Get a quote" button. Thin sand line below.
2. **Hero** (100vh): full-bleed aerial worksite photo (photos.aerialSite) darkened 60%, vertical and horizontal crosshair lines at 1/4 and 3/4. Two-line display headline "LAND / SURVEYS" in sand at 160 px behind which the photo's machinery sits. Under it in small caps: "DGPS · Drone · LiDAR · Cadastral — Raniganj, West Bengal". Bottom-left: stats strip (10+ yrs, ±8 mm, 1.2 cm, 24 h). Bottom-right: "Built on precision. Since 2014." with "precision" in the gold gradient.
3. **Marquee**: sand text on black strip: SIKKIM AIRPORT ✦ GUWAHATI AIRPORT ✦ FOREST LiDAR ✦ BLRO DEMARCATION.
4. **Services**: numbered list rows 01–08, each a full-width row with title (display font 40 px), short description, accuracy in mono, hover reveals deliverables and turns the row's number gold. Category filter as sand text links with underline.
5. **Estimator**: two columns on #161616. Left: four survey-type tiles (sharp, sand outline, gold when active), acres slider with mono number, terrain as segmented bar, deliverables as checklist with square boxes. Right: a "bill" card in mono with dashed rules, big total, WhatsApp button (yellow) and "sealed quotation" button (outline).
6. **Fleet**: four instrument blocks in a 2×2 grid, each with a huge index number, name, spec line in mono, feature tags.
7. **Vision**: dark photo (photos.siteTopDown) with grid lines, mission statement centered in uppercase sand, cursive signature "S.P.D" (Marck Script) in gold, four milestones as a row of pills.
8. **Why us**: six items in a 3-column grid, gold index numbers, sand titles.
9. **Contact**: left office card (address, phone, email, hours); right form with underline inputs; WhatsApp and submit buttons.
10. **Footer**: three columns, serving line, copyright.

## Motion

- Hero headline letters fade up on load (motion/react, 0.6 s stagger 0.04).
- Service rows: deliverables slide open on hover (max-height transition).
- No parallax, no video.

## Copy angle

Short, declarative, industrial. "Built on precision." "Surveyed, not estimated."

## What to measure

- Phone taps vs WhatsApp sends.
- Scroll depth to the Services list.
- Estimator completion rate.

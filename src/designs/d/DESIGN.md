# Design D — "Blueprint"

Clean corporate white with the logo's blue. Built from reference 5 (Nelson
CRM: white page, blue buttons, big serif headline centred under a wide image,
logo marquee in bordered cells, tabbed feature block with image on the right)
and reference 6 (Nepalona: mixed serif-italic / sans headline, fanned card
carousel, stat row 8,000+ m / 100+ / 50+).

## Hypothesis

Government and corporate buyers respond to a conventional, document-like
site in the brand's own colours; it reads as "established vendor". Expect:
higher email clicks and more form submissions than WhatsApp sends.

## Tokens

| Token | Value |
|-------|-------|
| bg | #ffffff, #f4f7fb (light blue-grey bands) |
| ink | #0b1f3a (navy), #475569 body |
| accent | #1a73d9 (logo blue) buttons/links, #0b1f3a navy headings |
| display font | Instrument Serif (regular + italic) 56–88 px, mixed with Space Grotesk 600 for one word |
| body font | Space Grotesk 400/500, 16 px |
| radius | 4 px (buttons), 8 px cards, bordered cells 1 px #e2e8f0 |

## Layout and section order

1. **Navbar**: bordered box logo left (like Nelson's boxed logo + blue square), right "Sign in"-style text link = "Call us" and a blue "Contact sales" = "Request quotation".
2. **Hero image band**: wide photos.droneForest at 16:7 with rounded corners, inset 24 px from the page edge.
3. **Headline block** centred: small "Used by 1,000+ sales teams" line becomes "Trusted on Sikkim & Guwahati Airport projects" with avatars → three small sector chips. Headline "Land & Aerial Survey *for Government* and Industry" in Instrument Serif with the italic part.
4. **Sector marquee**: bordered cells row (Airports Authority | Forest Dept. | NHAI | Mining | Municipal | Railways | Smart City | BLRO).
5. **Tabbed capabilities**: left column tabs (DGPS / Drone / Cadastral / GIS) in a blue segmented control; headline + paragraph + four mini features with icons; right: image card (photos.blueprint) with a floating white "chart" card showing accuracy numbers.
6. **Popular services** (Nepalona): heading "Discover *Our Most* Requested Surveys", fanned 5-card carousel with photo, name, price-from tag, "Explore" white button; prev/next arrows.
7. **Estimator**: white card on light band, document-like: numbered steps, blue active states, summary like an invoice.
8. **Stats**: 10+ / ±8 mm / 1.2 cm / 24 h in large Space Grotesk with captions.
9. **Fleet**: four bordered cells.
10. **Vision**: navy band, serif mission, S.P.D, milestones.
11. **Why us**: six items, two columns, blue bullets.
12. **Contact**: form + office.
13. **Footer**: white with bordered top.

## Motion

- Tabs crossfade content (0.25 s).
- Carousel: center card scale 1, neighbours 0.92 with slight rotate, scroll-snap.

## Copy angle

Measured, institutional. "Compliant. Documented. Delivered."

## What to measure

- Email link clicks and form submissions.
- Tab interactions.

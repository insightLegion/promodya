# Pramodya Group — A/B design program

Five complete landing-page designs for the same business and the same content.
Every visitor sees one design. A sliding "Designs" drawer at the bottom of every
page lets the team switch between them and compare.

## The business (what every design has to sell)

- **Who**: Pramodya Group, Raniganj, Paschim Bardhaman, West Bengal 713347.
- **What**: Government-contractor land surveying and drone aerial mapping.
  DGPS/RTK geodetic survey, drone photogrammetry, forest canopy LiDAR,
  airport runway and OLS survey, topographical/contour survey, cadastral
  BLRO/DLRO demarcation, highway/rail/pipeline alignment, GIS databases.
- **Proof**: 10+ years as a government contractor. Sikkim Airport and
  Guwahati Airport geodetic and runway work. Extensive forest mapping.
  DGCA-certified UAV pilots. Trimble/CHCNAV RTK, DJI Matrice/Mavic 3 Enterprise,
  Leica/Topcon 1" total stations, Pix4D/Agisoft/Civil 3D/ArcGIS lab.
- **Conversion**: a WhatsApp message to +91 94751 17744 with the enquiry
  pre-filled, or a phone call. Secondary: support@pramodyagroup.com.
- **Buyers**: government departments and municipal bodies, infrastructure
  contractors, mining and industrial estates, forest departments, private
  land owners needing BLRO-compliant demarcation.

All copy, numbers, prices and options live in one place: `src/content.ts`.
Designs import it, never retype it. Estimator maths lives in
`src/lib/estimate.ts`; WhatsApp message builders in `src/lib/whatsapp.ts`.

## The five designs

| ID | Name | Mood | Reference images | Hypothesis being tested |
|----|------|------|------------------|-------------------------|
| A | **Quarry** | Dark industrial editorial. Charcoal, sand text, gold line, giant condensed uppercase. | 1 (Phoenix mining), 2 (ABISH trust) | Heavy-industry buyers trust a brand that looks like their own sector. |
| B | **Control Point** | Light, warm field photography, red warning accent, problem-led headline. | 3 (PrimaVerse) | Leading with the cost of a bad survey converts better than leading with services. |
| C | **Atlas** | Immersive full-bleed hero with a glass quote panel; dark teal; stats bar. | 4 (Wanderlust) | Putting the estimator in the hero (first screen) raises WhatsApp sends. |
| D | **Blueprint** | Clean white and logo-blue corporate; serif headline; sector logo strip; tabbed capabilities. | 5 (Nelson CRM), 6 (Nepalona) | Government and corporate buyers respond to a conventional, document-like corporate site. |
| E | **Terrain** | Cream bento grid, olive accent, marquee ticker, pill tags, rounded photo cards. | 7 (Binar) | A friendly, modern layout widens appeal to private land owners and developers. |

Each design has its own folder under `src/designs/<id>/` with a `DESIGN.md`
(tokens, type, layout, section order, the hypothesis, what to measure) and a
`Page.tsx` that renders the whole site in that design.

## Section contract (same content, any order)

Every design must present all of these. Order and form are free.

1. Navigation with phone and a primary CTA.
2. Hero: positioning statement, proof (10+ yrs, airports, forest), CTA.
3. Services: the eight services with deliverables and accuracy.
4. Estimator: survey type, acres, terrain, deliverables, location; shows days
   and rupees; sends to WhatsApp; opens the quote form.
5. Instrument fleet: the four instrument groups.
6. Vision / milestones: the S.P.D mission statement and four milestones.
7. Why us: six reasons.
8. Contact: office, phone, email, hours, form with WhatsApp send.
9. Footer with quick links, services, service area.
10. Quote modal reachable from nav, hero and estimator.

## A/B mechanics

- Variant is chosen in this order: `?v=<id>` in the URL, then
  `localStorage.pg_variant`, then a random pick (true A/B assignment).
  The chosen id is stored, so a visitor keeps the same design on return.
- The drawer at the bottom (`src/components/VariantSwitcher.tsx`) is a small
  pill that slides up a horizontally scrolling row of design cards.
  Picking a card updates the URL and storage without a reload.
- Every WhatsApp message carries `[Design <id>]` at the end so conversions
  can be attributed to the design the visitor saw.
- To ship only one winner later: set `DEFAULT_VARIANT` in `src/variants.ts`
  and set `SHOW_SWITCHER` to false.

## Build

```
npm install
npm run dev      # http://localhost:5173/?v=a  (a|b|c|d|e)
npm run build
```

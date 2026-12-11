# Design B — "Control Point"

Light, warm, problem-led. Built from reference 3 (PrimaVerse: "ONE WRONG
CONTROL POINT CAN DELAY THE ENTIRE DRAWING SET." over a sunset survey photo,
total station in frame, red accent word, clean Poppins type) with the
corporate structure of reference 5 (white sections, logo strip).

## Hypothesis

Leading with the cost of a bad survey (delays, rejected BLRO drawings, rework)
converts better than leading with a list of services. Expect: higher
quote-form starts from private land owners and developers, lower bounce.

## Tokens

| Token | Value |
|-------|-------|
| bg | #ffffff, sections alternate with #f7f5f0 (warm paper) |
| ink | #13294b (navy from the logo), #4b5563 body |
| accent | #b5122b (red, one word per headline, warning icon), #1a73d9 (logo blue for links) |
| display font | Poppins 700/800, uppercase for hero only, 44–72 px, tight leading 1.05 |
| body font | DM Sans 400/500, 16–18 px |
| radius | 12 px cards, 999 pills |
| shadow | 0 10px 30px rgba(19,41,75,.08) |

## Layout and section order

1. **Navbar**: white, logo left, links, phone, red "Get instant quote" button.
2. **Hero**: full-width sunrise field photo (photos.sunriseField) with a white-to-transparent gradient from the top so the headline sits on light. Headline: "ONE WRONG CONTROL POINT CAN DELAY THE ENTIRE PROJECT." with "DELAY THE ENTIRE PROJECT." in red. Sub: "Survey data needs more than accurate drafting. It needs precision, consistency and attention to detail." Two CTAs: red "Get instant quote", outline "Call +91 94751 17744". Floating warning chip over the photo: "⚠ Control point error · ±2.4 m". Under hero: proof strip with the four stats.
3. **Sector strip**: grey logo-style text row of the sectors we serve (Airports Authority, Forest Dept., NHAI…) in a bordered marquee.
4. **Problem → Solution**: three cards "What goes wrong" (rejected BLRO drawings, runway gradient disputes, canopy data gaps) each paired with "How we prevent it" (RTK GCPs, OLS profiles, LiDAR ground classification).
5. **Services**: 4×2 grid of white cards with red icon chip, title, short, accuracy pill, "Enquire" link.
6. **Estimator**: paper-coloured section. Stepper 1–4 with navy numbers, red active states; result card on the right with a red total and green WhatsApp button.
7. **Fleet**: two-column alternating rows (text / spec panel) on white.
8. **Vision**: navy band with the mission statement, S.P.D signature in white, four milestone cards.
9. **Why us**: six checks in two columns with red check icons.
10. **Contact**: map-style office card + form.
11. **Footer**: navy.

## Motion

- Hero warning chip pulses (opacity 1 → .6, 2 s).
- Cards lift 4 px on hover.

## Copy angle

Direct, cautionary, then reassuring. Every section opens with the risk and closes with the fix.

## What to measure

- Quote-modal opens from the hero.
- Click-through on "How we prevent it" cards.

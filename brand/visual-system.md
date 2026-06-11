# Visual system — the rules of the look

Source of truth: One Raceway Style Guide 2023.1, encoded in `tokens/tokens.json`. Never invent values; if it isn't in the tokens, it isn't in the brand.

## Colour

Three brand colours supported by a small utility set. All values are exact.

| Token | Hex | Role |
| --- | --- | --- |
| `palette.dark-blue` | `#012169` | Primary brand colour (PMS 280C). Fills: feature surfaces, header bands, hero fields. |
| `palette.light-blue` | `#B9D9EB` | Tint fill for soft surfaces and accents on dark blue. **Never a text colour on light backgrounds.** |
| `palette.orange` | `#FF6720` | The accent (PMS 165C). CTAs, The One, speed lines, numbers. **Never a page background, never body text.** |
| `palette.tarmac` | `#000A20` | Near-black. Primary text on light; the dark surface. |
| `palette.white` | `#FFFFFF` | Text on dark; default page background. |
| `palette.light-grey` | `#BABABF` | Muted text, disabled states. |
| `palette.grey` | `#3E4857` | Secondary text on light surfaces. |
| `palette.smoke` | `#F8F8F8` | Subtle light surface (cards, alternating bands). |
| `palette.error` | `#FF3B20` | Utility only — error states. Never decorative. |

**Usage map (from the style guide):** Text = Tarmac, White, Light Grey, Grey. Fills = Tarmac, Light Blue, Dark Blue, Smoke, White. Accents = Orange. Utility = Error.

### WCAG-checked pairings (contrast ratio, AA normal ≥ 4.5, AA large ≥ 3.0)

| Text on background | Ratio | Verdict |
| --- | --- | --- |
| Tarmac on White | 19.73 | AAA — default body |
| Tarmac on Smoke | 18.58 | AAA |
| Tarmac on Light Blue | 13.33 | AAA |
| Grey on White | 9.25 | AAA — secondary text |
| Dark Blue on White | 14.76 | AAA — headings/links |
| Dark Blue on Light Blue | 9.97 | AAA |
| White on Dark Blue | 14.76 | AAA |
| White on Tarmac | 19.73 | AAA |
| Light Blue on Dark Blue | 9.97 | AAA — secondary text on dark |
| Light Grey on Tarmac | 10.21 | AAA — muted text on dark |
| Tarmac on Orange | 6.78 | AA — the only text colour for orange CTAs |
| Orange on Dark Blue | 5.07 | AA — orange accents/numerals on navy |
| Orange on Tarmac | 6.78 | AA |
| **White on Orange** | **2.91** | **Fails — never set white text on orange** |
| **Orange on White** | **2.91** | **Fails for text — orange is a graphic accent on light, not a text colour** |
| Error on White | 3.56 | Large text/icons only |

### Modes

Two modes, switched with one attribute — primitives never change, only the `--brand-*` aliases:

- **Light (default):** white page, Tarmac text — websites, documents, content slides.
- **Dark (`data-brand-mode="dark"`):** Tarmac/Dark Blue surfaces, White text, Light Blue secondary — heroes, title slides, signage, social tiles.

## Typography

Both families are Google Fonts, self-hosted in `fonts/` (latin subset). One family name per typeface; weight via `font-weight`.

| Family | Weights vendored | Use |
| --- | --- | --- |
| **Goldman** | 400, 700 (the only weights that exist) | All headings, display sizes, pull-quotes and CTAs. Never body copy. |
| **Montserrat** | 300, 400, 600 | Body copy and text links (300 is the brand default); 400/600 for UI labels and emphasis. Never headlines. |

Rules from the guide: **Goldman Bold for H1/display and CTAs** (CTAs in ALL CAPS); **Goldman Regular for H2–H6** and sub-headings; **Montserrat Light for body copy and text links**. Headings track at −2%, body at +2%; headings lead at 120%, body at 140%.

> Note: the guide's type-scale page annotates P sizes with "Goldman Regular", but its Fonts page assigns body copy to Montserrat Light — and the live site sets body in Montserrat. Follow the practical rule above.

### Type scale (desktop / mobile, from the guide)

| Style | Desktop | Mobile | Weight |
| --- | --- | --- | --- |
| H1 | 64px / 4rem | 40px / 2.5rem | Goldman Bold |
| H2 | 48px / 3rem | 32px / 2rem | Goldman Regular |
| H3 | 40px / 2.5rem | 28px / 1.75rem | Goldman Regular |
| H4 | 32px / 2rem | 24px / 1.5rem | Goldman Regular |
| H5 | 24px / 1.5rem | 20px / 1.25rem | Goldman Regular |
| H6 | 20px / 1.25rem | 16px / 1rem | Goldman Regular |
| P1 | 20px / 1.25rem | 18px / 1.125rem | Montserrat Light |
| P2 (default) | 16px / 1rem | 14px / 0.875rem | Montserrat Light |
| P3 | 12px / 0.75rem | 10px / 0.625rem | Montserrat Light, 0% tracking |

Print scale (A4/A5 collateral): Display 1 96pt, Display 2 64pt (both Goldman Bold), then H1 32pt Bold down through H6 12pt Regular; body P1 11pt / P2 9pt / P3 8pt.

## Shape

These are conventions derived from the brand's own artwork (race banners, presentation template, container signage) rather than explicit guide rules:

- **Corners are square** or barely rounded (≤ 4px for small UI like form fields). The brand's geometry is angular, not soft.
- **The speed cut** — a ~12° slant (`--shape-skew: -12deg`) on banner edges, dividers and highlight bars. It is the signature shape move; use it for accents, not for text containers.
- **Thin orange rules** (2–8px) as speed lines along edges of dark surfaces.
- No drop shadows on brand marks; minimal elevation generally.

## Logo

Files in `logo/svg` (with PNG fallbacks in `logo/png`). Three lockups × four colourways, named `logo-{primary|stacked|icon}-{colour|colour-reverse|white|black}`.

- **Order of preference:** colour → colour-reverse → white/black only when colour is not practical.
- **Primary** (horizontal) is preferred wherever it fits; **stacked** when the application is square-ish; the **icon** (1R) only on social media/web channels and select signage, accompanied by the full logo where possible.
- **Clear space:** primary — the height of the O in ONE on all sides; stacked — the width of the O; icon — 50% of icon height.
- **Minimum size:** primary and stacked 50px / 12mm tall; icon 30px / 8mm tall.
- **Never:** place the full-colour logo on orange or light blue; place any logo over cluttered or half-dark/half-light imagery; recolour; add drop shadows; stretch or alter proportions; build composite/co-branded lockups without One Raceway approval; print an unnecessary bounding box — pick the right variant instead.
- There is no "colour alternate" artwork file (the guide shows the colour logo on a light-blue field); use `logo-primary-colour` on Light Blue, which passes contrast comfortably.

> Artwork hex note: the logo SVGs export with near-identical values (`#012269`, `#B9D8EA`, `#FF6620`). Leave the artwork untouched, and never copy those values into UI — UI colour always comes from the tokens (`#012169`, `#B9D9EB`, `#FF6720`).

## The One

The brand's supporting graphic — a stylised racing "1" (files in `illustrations/the-one/`). It represents crossing the line first *and* the unity of the One Raceway family. Unlike the logo, **The One may be used partially**: crop it off an edge, oversize it behind content, or use it to clip an image. Keep it orange where possible; bordered variants exist for light and dark surfaces, plus mono black/white fallbacks.

## Icons

Google **Material Symbols — Outlined, weight 400, grade 0** (fonts.google.com/icons?icon.style=Outlined). Never mix icon sets, never restyle weights.

## Imagery

Three tests for any photo — see `brand/photography.md`: **Relevant** (matches the category/series/event being promoted), **Racey** (speed, adrenaline; motion blur and shallow depth of field encouraged), **Real** (the people and community, not just machinery).

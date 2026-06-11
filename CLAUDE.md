# One Raceway — agent instructions

You are working with the brand system for One Raceway, a motorsport circuit in Goulburn NSW. This repo is the single source of truth. Read this file fully before producing anything.

## Non-negotiable rules

1. **Australian English, always.** Colour, tyre, organise, centre, programme where natural. No American spellings anywhere.
2. **Colours come from `tokens/` only.** Nine colours exist: Dark Blue `#012169`, Light Blue `#B9D9EB`, Orange `#FF6720`, Tarmac `#000A20`, White, Light Grey `#BABABF`, Grey `#3E4857`, Smoke `#F8F8F8`, Error `#FF3B20`. Never invent tints, shades or gradients.
3. **Orange is an accent, never a surface or body text.** No orange page backgrounds, no orange paragraphs. Orange CTAs take **Tarmac** text (6.78:1) — **white text on orange fails contrast (2.91:1) and is forbidden**. Orange text on white is also forbidden.
4. **Goldman for headings and CTAs; Montserrat for body. Never swap them.** H1/display: Goldman Bold. H2–H6: Goldman Regular. CTAs: Goldman Bold ALL CAPS. Body and links: Montserrat Light (300). Goldman has only 400 and 700 — request no other weights.
5. **Logo handling:** preference order is colour → colour-reverse → white/black (only when colour is impractical). Never place the full-colour logo on Orange or Light Blue. Never recolour, shadow, stretch, crop or composite the logo. Clear space: height of the O in ONE (primary), width of the O (stacked), 50% of height (icon). Minimums: 50px primary/stacked, 30px icon. The 1R icon alone is for social/web and select signage only.
6. **The One (the orange "1" graphic) may be cropped and oversized — the logo may not.** It's the one asset designed for partial use.
7. **Never edit files in `logo/` or `illustrations/`**, and never copy the artwork's export hexes (`#012269`, `#B9D8EA`, `#FF6620`) into UI — UI colour always comes from tokens.
8. **Icons:** Google Material Symbols, Outlined, weight 400, grade 0. No other icon sets.
9. **Inclusive grassroots tone.** Never elitist, never gatekeeping, no exclamation marks in body copy. If a first-timer would feel unwelcome, rewrite it.
10. **Never edit `tokens/tokens.css`, `tokens/tokens.ts` or `tailwind.preset.ts` by hand** — edit `tokens/tokens.json` and run `node scripts/generate-tokens.mjs`.

## Reading order

- **Any visual work:** `brand/visual-system.md` → `tokens/tokens.css` → `styles/globals.css`.
- **Any copy:** `brand/voice.md` → `brand/messaging.md` (lift approved copy directly).
- **Web/UI builds:** the two above → `components/` → `examples/landing.tsx`.
- **Decks/documents:** `brand/visual-system.md` → `examples/title-slide.html` + `examples/content-slide.html` (slides) or `examples/proposal-cover.html` (documents).
- **Context about the business:** `brand/overview.md`, `brand/services.md`, `brand/team.md`.

## Decision tree

- Need a colour → `tokens/tokens.css` (use `--brand-*` aliases; `--palette-*` are the raw primitives underneath).
- Need a colour in TS/React → `tokens/tokens.ts`; building a PowerPoint with PptxGenJS → `colorsNoHash` in the same file.
- Tailwind project → `tailwind.preset.ts` (keys are camelCase: `brandBgBrand`, `brandAccentDefault`, `font-display`, `font-body`).
- Need the logo → `logo/svg/logo-{primary|stacked|icon}-{colour|colour-reverse|white|black}.svg` (PNG fallbacks in `logo/png`).
- Need the big orange 1 → `illustrations/the-one/` (variant guide in `components/TheOne.tsx`).
- Need fonts → `fonts/fonts.css` (one family name per typeface, weights via `font-weight`).
- Need how they sound → `brand/voice.md`. Need words to ship → `brand/messaging.md`.
- Need a dark layout → set `data-brand-mode="dark"` on the section and keep using the same `--brand-*` aliases.
- Choosing a photo → `brand/photography.md` (relevant, racey, real).

## Calibration

**Headline, off-brand:** "Experience Our World-Class Motorsport Facility!"
**Headline, on-brand:** "The new home of racing."

**CTA, off-brand:** orange button, white lowercase text, "Learn more".
**CTA, on-brand:** orange button, Tarmac text, Goldman Bold — "SEE FULL CALENDAR".

**Body, off-brand:** "One Raceway offers unparalleled state-of-the-art racing solutions for discerning petrolheads."
**Body, on-brand:** "Any car, any driver. 2.35 km, both directions. Everyone starts somewhere; most people never stop."

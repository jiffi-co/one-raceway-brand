# One Raceway — brand as code

The brand system for [One Raceway](https://www.oneraceway.com.au) (Goulburn NSW — Australia's only bi-directional racing circuit), captured as a repo that AI design tools and humans can both read. Built and maintained by [Jiffi](https://jiffi.co).

## Use it

- **Claude Design / V0 / Cursor / Figma Make:** link this repo as the design-system source. Agents: start at [CLAUDE.md](./CLAUDE.md).
- **npm:** `npm install github:jiffi-co/one-raceway-brand` then `import { colors } from "@jiffi-co/one-raceway-brand/tokens"`, `@import "@jiffi-co/one-raceway-brand/css"`, or add the Tailwind preset via `presets: [require("@jiffi-co/one-raceway-brand/tailwind")]`.
- **By hand:** every value you need is in `tokens/tokens.json` and `brand/visual-system.md`.

## What's inside

| Path | Contents |
| --- | --- |
| `tokens/` | Design tokens — `tokens.json` (source of truth, W3C DTCG) plus generated `tokens.css`, `tokens.ts`, and `tailwind.preset.ts` at the root. Light + dark modes. |
| `fonts/` | Self-hosted Goldman (400/700) and Montserrat (300/400/600), woff2/woff/ttf, with `fonts.css` and OFL licences. |
| `logo/` | All 12 logo variants (primary, stacked, icon × colour, colour-reverse, white, black) as SVG + PNG. |
| `illustrations/the-one/` | The One — the brand's orange "1" supporting graphic, 7 variants, SVG + PNG. |
| `components/` | Reference React + Tailwind: Button, Card, Hero, CTASection, Nav, Footer, Logo, TheOne. |
| `examples/` | Full-page proof: `landing.tsx`, `proposal-cover.html`, `title-slide.html`, `content-slide.html`. |
| `styles/` | `globals.css` — tokens + fonts + base element styles (the guide's type scales). |
| `brand/` | The prose: overview, voice, visual system, messaging, photography, services, team. |

## Rules of the road

Edit `tokens/tokens.json`, then `node scripts/generate-tokens.mjs` — never hand-edit the three generated files. Logo and illustration artwork is untouchable. The deeper rules (colour restrictions, type pairings, logo handling, voice) live in [CLAUDE.md](./CLAUDE.md) and `brand/`.

Source: One Raceway Style Guide 2023.1, oneraceway.com.au, and original logo artwork supplied by One Raceway.

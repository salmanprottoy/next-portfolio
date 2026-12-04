# Salman Prottoy Portfolio — Design System

## Direction

**Manga Systems Atlas**: a production-engineering portfolio expressed through Nordic restraint and anime/manga composition. Use action-line energy, angular panel cuts, and impact colors without copying characters, franchise marks, costumes, or copyrighted artwork.

The page is for engineering hiring managers. Its single job is to establish production credibility quickly and make selected work, résumé, and contact easy to reach.

## Design Dials

- Variance: **8/10** — asymmetric details inside a disciplined grid
- Motion: **4/10** — one interactive retrieval trace; minimal reveal motion elsewhere
- Density: **5/10** — compact evidence, readable prose, 4/8px spacing rhythm

## Color Tokens

| Role | Dark | Light | Purpose |
|---|---:|---:|---|
| Ink / background | `#0B1215` | `#E7ECEF` | Page canvas |
| Panel / card | `#141C1F` | `#FFFFFF` | Content surfaces |
| Foreground | `#E7ECEF` | `#0F1E24` | Primary text |
| Graphite | `#98A3AA` | `#526169` | Secondary text |
| Ki cyan | `#2DD4BF` | `#0E6B5E` | Systems, links, active states |
| Impact orange | `#FF6B35` | `#C23400` | Primary CTA, focus, impact marks |

Use orange sparingly: primary CTA, short slashes, active trace packets. Cyan is the steady system color. Never add generic AI purple/pink.

## Typography

- Display: **Space Grotesk 600–700** — names and section theses
- Body: **Instrument Sans 400–600** — prose and descriptions
- Utility: **JetBrains Mono 400** — evidence labels, dates, trace data
- Body text: 16px minimum, 1.65–1.75 line height
- Utility labels: 11px minimum; avoid 9–10px metadata
- Long prose measure: 60–75 characters

## Layout

- Max content width: `80rem`
- Breakpoints tested: 375 / 768 / 1000 / 1440px
- Hero switches to two columns at 900px, not 1024px
- Content order: Hero → Selected Work → Experience → Profile → Education → Research → Toolkit → Contact
- Primary desktop navigation: Work, Experience, Profile, Toolkit, Contact
- Use visible section rules as manga panel gutters, not decoration-only numbering

## Signature Element

The **Cel-Shaded Systems Core** is the one high-complexity element. A Three.js energy form represents retrieval, reasoning, building, and shipping as orbiting system layers. Surround it with a subtle radial speed-line burst. All other sections remain quiet.

## Components

- Cards: 1px semantic border, near-square corners, 2px cyan or orange impact tab
- Primary button: impact orange; hover transitions to cyan; 44px minimum height
- Secondary button: transparent with visible border
- Focus: 2px orange ring + offset; never remove without replacement
- Profile portrait: 128×160px at desktop in an angular crop; meaningful alt text
- Project cards: category labels (`AI system`, `Platform`, `Research`), not arbitrary sequence numbers

## Motion

- The Three.js scene caps DPR, pauses offscreen, exposes pause/play, and disposes GPU resources
- Timeline reveal: 8px / 350ms maximum
- No section-wide 50px fly-ins or animation on every skill chip
- Respect `prefers-reduced-motion`; render final state immediately

## Guardrails

- No anime characters, franchise logos, replica symbols, or fan art
- No glow on every panel, glassmorphism stacks, or purple AI gradients
- No body text below 12px; default body is 16px
- No hover-only interaction or tiny touch targets
- No repeated name/profile copy when the page already has a clear H1
- No unverified metrics or decorative “power levels”

## Quality Checklist

- Contrast ≥4.5:1 in both themes
- All controls keyboard reachable and ≥44px where tapped
- No horizontal overflow at 375px
- Selected work appears before the long employment timeline
- Hero and header fit a 1000px-wide laptop without stacking
- Reduced-motion mode shows a complete static scene

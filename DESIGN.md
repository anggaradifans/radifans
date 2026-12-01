# DESIGN.md — Radifans Editorial Minimal Design System

> Direction: **Editorial Minimal / Architectural Engineer Portfolio**  
> Reference benchmark: Dennis Snellenberg–inspired rhythm & restraint, typography-led (no hero portrait)  
> Mode: **Light-first with Deep Charcoal closing band**

---

## 1. Creative North Star

A calm, high-trust engineering portfolio built around **proportion, whitespace, and hairline structure** rather than decorative cards, neon glows, or icon grids. The interface recedes so real shipped software, architectural clarity, and career depth take center stage.

---

## 2. Color System

| Role | Token | Hex / Value | Usage |
|---|---|---|---|
| Hero ground | `--bg-hero` | `#E8E7E3` | Warm architectural stone for the opening viewport |
| Page ground | `--bg-page` | `#F7F6F3` | Warm paper off-white for main content sections |
| Elevated surface | `--bg-surface` | `#FFFFFF` | Clean framing for product screenshots and lightbox |
| Closing band / dark UI | `--bg-dark` | `#1C1D20` | Contact footer, dark pill buttons, mobile drawer |
| Dark elevated surface | `--bg-dark-elevated` | `#26282C` | Secondary buttons and borders on dark ground |
| Primary ink | `--ink` | `#1C1D20` | Headings, primary copy on light (`>14:1`) |
| Secondary ink | `--ink-muted` | `#5B5D63` | Descriptions, body copy on light (`>6.2:1`) |
| Subtle ink | `--ink-subtle` | `#6E7076` | Dates, metadata on light (`≥4.7:1`) |
| Ink on dark | `--ink-on-dark` | `#F4F3EF` | Primary text on `#1C1D20` |
| Muted ink on dark | `--ink-on-dark-muted` | `#A1A3AA` | Secondary copy & utility labels on dark |
| Accent | `--accent` | `#3B5BFF` | Restrained cobalt — primary CTA hover fill, focus, selection |
| Hairline (light) | `--hairline` | `rgba(28, 29, 32, 0.14)` | `1px` structural row dividers |
| Hairline (dark) | `--hairline-dark` | `rgba(244, 243, 239, 0.16)` | `1px` dividers in dark footer |

---

## 3. Typography

- **Display & UI:** `Plus Jakarta Sans` (`400`, `500`, `600`, `700`) — neo-grotesk clarity; medium weight (`500`) at large display sizes for editorial authority.
- **Data & Timestamps:** `JetBrains Mono` (`400`, `500`) — strictly for dates, live Jakarta WIB clock, and technical metadata (`font-variant-numeric: tabular-nums`).
- **Display ceiling:** `clamp(2.75rem, 6vw, 5.5rem)`, `line-height: 1.03`, `letter-spacing: -0.035em`.
- **Body measure:** `60–72ch`, `16px–18px`, `line-height: 1.65`.
- **No eyebrows/kickers above headings** — headings carry their own weight.

---

## 4. Layout & Rhythm

- Container max-width: `1200px`, fluid horizontal gutter `clamp(20px, 5vw, 64px)`.
- Sections separated by generous vertical rhythm (`clamp(72px, 10vw, 136px)`) and `1px` hairline rules—never nested bordered cards.
- **Selected Work:** Full-width horizontal hairline rows with a floating cursor-tracked screenshot preview on desktop hover and dedicated `/projects/[id]` case-study routes.
- **Experience & Capabilities:** Editorial two-column hairline rows grouping roles by employer, followed by a quiet typographic capabilities matrix (no icon-in-a-box grid).
- **Closing Band:** Deep charcoal `#1C1D20` section with direct email CTA, one-click copy email, CV/GitHub/LinkedIn pills, and live `Asia/Jakarta` (WIB) local time.

---

## 5. Motion & Browser Surfaces

- One signature authored interaction: smooth cursor-following floating preview on Selected Work rows with exponential ease-out (`cubic-bezier(0.16, 1, 0.3, 1)`), respecting `prefers-reduced-motion`.
- Tactile pill buttons with smooth fill/color transitions.
- Custom themed `::selection`, `:focus-visible`, underline offsets, and `tabular-nums` on all dates and clocks.

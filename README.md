# Neto · Design System

> **Neto** es una solución de software de accesibilidad para Android diseñada para conductores de plataformas (Uber, Cabify, DiDi). La app captura datos de viajes en tiempo real mediante capas de *overlay* inteligentes, permitiendo al conductor ver su **rentabilidad neta antes de aceptar el viaje**.

**Claim central:** "Sabé cuánto ganás *antes* de aceptar."
Optimizamos la toma de decisiones, reducimos el estrés operativo y maximizamos los ingresos reales del conductor mediante el análisis automático de nodos de UI.

---

## Product context

Neto is **not** a driver app of its own — it's an **accessibility overlay** that sits on top of Uber / Cabify / DiDi. When a ride request appears, Neto reads the trip metadata (distance, pickup, fare, surge) from the host app's UI tree and instantly renders a translucent card showing **net earnings** after fuel, commission, depreciation, tolls and the driver's personal hourly target.

Core surfaces we design for:

| Surface | Purpose | Design width |
|---|---|---|
| **Overlay card** | The floating verdict above Uber/DiDi — the single most important screen | 380pt wide |
| **Driver dashboard** | Real-time stats for the current shift | Android (412dp) |
| **Config screens** | Vehicle, fuel, targets, platform commissions | Android (412dp) |
| **Onboarding** | First-run: permissions, vehicle, baseline costs | Android (412dp) |
| **Marketing site** | neto.app — conversion + install | 1440 web |

---

## Sources given

| Source | Location |
|---|---|
| Master logo (PNG, 4267×4267 on navy) | `uploads/logo neto 1024.png` |
| Brand description | Inline in the brief |

> ⚠️ **No codebase or Figma was provided.** The visual foundations below are **derived from the logo + brand positioning**, not extracted from an existing product. Treat them as a proposed starting system — they need a pass from the founding team to ratify. See "Caveats" at the bottom.

---

## Brand essence

- **What we are:** a financial co-pilot for gig drivers.
- **What we are NOT:** a gamified, playful consumer app. No confetti, no emoji-first copy.
- **Tone:** calm, numerate, respectful of the driver's time and livelihood. Think *Wise* or *Revolut* — not *Duolingo*.
- **Language:** Spanish-first (rioplatense/neutral LatAm). English is secondary.

---

## CONTENT FUNDAMENTALS

### Voice
Pro-driver, plainspoken, honest with numbers. We never over-promise. We show the math.

- **Point of view:** second person informal — **"vos"** in Argentina/Uruguay contexts, **"tú"** for neutral LatAm, **"you"** in English. Default to **vos** when in doubt; it matches the target driver's register.
- **Stance:** informed, confident, never condescending. The driver knows their job; we hand them better data.
- **Casing:** Sentence case everywhere — buttons, headers, labels. Never `ALL CAPS` except tiny eyebrow/tag labels.
- **Numbers:** always formatted with locale separators and the currency sign. Profit/loss always shown with explicit sign: `+$840` / `−$120`. Net amounts use the mono/tabular font.
- **Emoji:** **no.** This is a tool about money. An occasional ✓ / ✕ glyph is fine inline; brand-wide we prefer Lucide-style line icons.

### Voice examples

| Instead of | Write |
|---|---|
| "🎉 Awesome trip!" | "Viaje rentable. Neto: **+$620**." |
| "Uh oh, bad fare!" | "Por debajo de tu objetivo. Neto estimado: **−$80**." |
| "Tap to accept" | "Aceptar viaje" (verb + object, infinitive for buttons) |
| "Your earnings" | "Tu neto de hoy" |
| "Welcome to Neto!" | "Bienvenido. Empecemos por tu vehículo." |

### Copy patterns
- **Microcopy before numbers:** `Neto estimado` · `Por hora` · `Descontando combustible` · `Tras comisión`
- **States:** `Rentable` · `Marginal` · `Pérdida` (never "good/bad")
- **CTAs (verb-first, infinitive):** `Aceptar viaje` · `Rechazar` · `Ver desglose` · `Configurar vehículo`
- **Empty states:** short and instructive. "Todavía no registraste viajes hoy. Cuando Uber te mande una solicitud, Neto aparece encima."

---

## VISUAL FOUNDATIONS

### Color
Two colors do 90% of the work: **Navy `#3B495C`** (authority, calm, the logo background) and **Green `#0AAE4D`** (growth, profit, the arrow).

- **Navy** is used for: primary text, overlay card background, dashboard chrome, logo mark.
- **Green** is used for: the accent, positive deltas, CTAs, the "rentable" verdict. **Green means profit** — do not spend it on decorative purposes.
- **Red `#E23B3B`** — reserved for loss-making trips. Used sparingly.
- **Warm yellow `#F5A524`** — surge / warning.
- Neutrals are tinted cool (pulled toward the navy) — never pure grey. See the full scale in `colors_and_type.css`.

### Type
- **Inter** for all UI and display. Tight tracking on big numbers (`-0.02em`).
- **JetBrains Mono** for monetary figures (tabular numerals matter — columns of amounts must align).
- Hierarchy leans on **size + weight**, not on color. Heaviest weight used is 800 (Extra Bold) — only for the biggest hero numbers.

> ⚠️ **Font substitution flag:** no font files were provided. Inter + JetBrains Mono are reasonable open-source defaults that match a trustworthy fintech register. If the real product uses **Manrope, Plus Jakarta Sans, Geist, or similar**, swap the `--font-*` vars and the system continues to work.

### Spacing & layout
- **4pt grid** throughout. See `--s-*` tokens.
- Overlay cards are **compact** — they sit on top of another app and cannot steal attention from the map. Tight padding (`16px`), tight line height.
- Dashboard screens are **breathing** — `24px` card padding, generous vertical rhythm.
- **One figure per card.** Overlay and dashboard cards each showcase a single dominant number. Secondary stats are smaller and beneath.

### Backgrounds
- Light mode: `#F7F8FA` page, white cards.
- Overlay mode: **translucent navy** (`rgba(31,39,50,0.94)`) so the host app peeks through slightly — signals that Neto is non-invasive and can be dismissed.
- **No gradients** except the one subtle green-to-navy diagonal that echoes the logo arrow — use only on marketing, never inside the product.
- **No photography** inside the product UI. Marketing uses real driver imagery (warm, documentary, never stock-photo-smiley).
- No textures, no noise, no hand-drawn illustrations. This is a numerate product.

### Motion
- Default easing: `cubic-bezier(0.2, 0.8, 0.2, 1)` — decisive out, no bounce.
- Durations: `120ms` for micro (hover/press), `200ms` standard, `320ms` for sheet/overlay transitions.
- **Overlay card enter:** fade + 8px rise from bottom, `200ms`.
- **Number rolls:** when a net amount changes, it counter-animates (CountUp-style) over `320ms`. Never fades between values — drivers need to see movement.
- **No celebratory animations.** No confetti, no pulse on profit — a green color state is enough.

### Interaction states
- **Hover (desktop):** background darkens 4% (on light) or lightens 6% (on dark). No color shift.
- **Press (mobile):** 97% scale + 8% opacity overlay. Max 120ms.
- **Focus:** 3px green ring at 30% alpha (`--shadow-focus`). Always visible on keyboard nav.
- **Disabled:** 40% opacity, no pointer events. Never grey out the number — hide it behind a "—".
- **Selected:** 2px navy border + tinted `--navy-050` fill.

### Borders & shadows
- Borders are **always cool-neutral** (`--navy-100/200`), never black.
- Default card: `1px solid var(--border-subtle)` + `--shadow-sm`. No border if a shadow is present and the card sits on colored bg.
- Overlay card uses the dedicated `--shadow-overlay` — heavier, since it floats above another app.
- **Corner radii:** `10px` standard, `14px` for overlay card, `20px` for bottom sheets, `9999px` for pills and avatars. No sharp corners (0px) anywhere.

### Transparency / blur
- Overlay card: translucent navy, no backdrop blur (Android overlay perf).
- Modal scrims: solid black at 55%.
- Avoid glassmorphism elsewhere — it distracts from numbers.

### Iconography
See **ICONOGRAPHY** below.

---

## ICONOGRAPHY

- **Primary icon set: [Lucide](https://lucide.dev)** — 1.5px stroke, rounded joins. Matches the geometric/engineered feel of the Neto wordmark.
- Loaded via CDN: `https://unpkg.com/lucide@latest/dist/umd/lucide.js`. For production, import specific icons from `lucide-react`.
- **Stroke width:** 1.75px for ≤20px icons, 2px for larger. Never mix weights in the same view.
- **Color:** icons inherit `currentColor`. Default to `--fg-2`; active state uses `--fg-1`; accent state uses `--green-600`.
- **No filled/bold variants** in the product — line only. Exception: the brand N mark, which is the only "filled" glyph in the system.
- **No emoji** in product copy. In code comments, docs, or marketing tweets: fine.
- **Unicode glyphs allowed inline:** `↑ ↓ → ← ✓ ✕ · —` — used in micro-contexts like deltas and list separators.
- **Platform logos** (Uber, Cabify, DiDi) live in `assets/platforms/` — always reproduced in their official brand color, never recolored. See [caveat].

> ⚠️ Platform logos were not provided; placeholders are used. **Replace with official brand assets before shipping** (licensing matters — all three publish brand guidelines on request).

---

## Files & index

```
/
├── README.md                     ← you are here
├── SKILL.md                      ← Claude-Code compatible skill manifest
├── colors_and_type.css           ← design tokens: colors, type, spacing, radii, shadows, motion
├── assets/
│   ├── logo-navy.png             ← primary lockup, logo on navy square
│   ├── logo-transparent.png      ← for dark backgrounds (white N + green arrow)
│   ├── logo-dark-on-light.png    ← navy N + green arrow, for white backgrounds
│   ├── logo-icon-256.png         ← small app-icon render
│   └── favicon-64.png            ← favicon
├── fonts/                        ← drop .woff2/.ttf here; @font-face picks them up
├── preview/                      ← design-system-tab cards (one concept per card)
└── ui_kits/
    └── neto_android/             ← primary product surface — the overlay + driver app
        ├── README.md
        ├── index.html            ← interactive click-through prototype
        ├── components/*.jsx      ← reusable UI pieces (overlay card, stat tiles, buttons, etc.)
        └── screens/*.jsx         ← full composed screens
```

---

## Caveats & open questions

1. **Fonts are proposed, not confirmed.** Inter + JetBrains Mono are placeholders — please confirm or send the real font files.
2. **No product codebase / Figma was provided.** Components in `ui_kits/neto_android/` are first-pass proposals extrapolated from the brand + positioning. They need review.
3. **Color extensions (loss red, surge yellow, info blue)** were chosen to harmonize with the brand navy/green. Confirm semantic colors with the team.
4. **Platform logos (Uber/Cabify/DiDi)** are placeholders. Replace before any production use.
5. **Voice examples** assume rioplatense/neutral LatAm Spanish. Adjust if the target market differs (e.g. Mexico uses `tú` + different idioms).
6. **The overlay aesthetic** (translucent navy card) is an opinionated choice — could also be light. Happy to explore a light-overlay variant.

**→ Please review the Design System tab, then tell me where to iterate first.**

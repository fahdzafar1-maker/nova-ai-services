# Visual Identity: "Midnight & Platinum"

**Positioning in one line:** the calm, precise expert that runs your front desk at 3am. The site should feel like a private bank's app crossed with a flight deck. It's quiet and confident, every pixel is deliberate, and nothing shouts.

Tokens live in `tailwind.config.ts` and `app/globals.css`. This file explains how to use them.

---

## 1. Principles

1. **Depth from light, not neon.** Use hairline borders, a top-edge highlight and soft shadows. Glow is reserved for the primary button and live AI signals.
2. **One loud thing per view.** Each screen has exactly one filled primary button. Everything else is quiet.
3. **Colour has a job.** Blue means act, cyan means AI is live, champagne means trust and premium, rose means problem. Never use a colour for decoration alone.
4. **Editorial contrast.** A geometric sans for statements, with a serif italic for the one or two words that carry the feeling.
5. **Motion confirms, never performs.** Animations answer "did that work?" or guide the eye. Every effect is disabled under `prefers-reduced-motion`.

---

## 2. Colour

| Role | Token | Hex | Use |
|---|---|---|---|
| Canvas | `night-950` | `#040814` | Page background |
| Surface | `night-900` / `night-800` | `#070D1D` / `#0B1428` | Cards, panels (as an 80% gradient) |
| Raised | `night-700` / `night-600` | `#111D38` / `#1A2A4D` | Hover fills, preview wells |
| Text, primary | `white` | `#FFFFFF` | Headlines, key values |
| Text, body | `silver` | `#C6CFDD` | Paragraphs on dark |
| Text, secondary | `silver-400` | `#8E9AB0` | Intros, descriptions |
| Text, tertiary | `silver-600` | `#7A879E` | Captions, placeholders, kickers |
| **Action** | `electric` | `#3D8BFF` (300 `#9CC2FF`, 400 `#6AA6FF`, 600 `#2266E0`) | Primary buttons, links, focus, selected states |
| **AI / live** | `cyan` | `#4FD8F7` | Live indicators, AI activity, focus ring |
| **Trust / premium** | `champagne` | `#D9BF8C` (300 `#EBDDBF`, 600 `#A88B57`) | Eyebrows, trust icons, "Recommended", guarantees. **Use at most 5% of any screen** |
| Success | `success` | `#34D399` | Live dots, confirmations, WhatsApp |
| Warning | `warning` | `#FBBF24` | Pending states |
| Danger / pain | `danger` (+ Tailwind `rose-*`) | `#FB7185` | Errors, "cost of inaction", pain icons |

Borders are white at 7% for cards, 10–15% for controls and 22% for emphasis.
Contrast on night-950: silver about 12:1, silver-400 about 6.5:1, electric about 6:1, champagne about 11:1. silver-600 is about 5.5:1 (raised from #5E6A80 after a Lighthouse audit flagged 3.7:1). Text on a filled button uses `electric-600` behind white (about 5:1).

---

## 3. Typography

| Role | Family | Use |
|---|---|---|
| Display | **Sora** (self-hosted variable) | H1–H3, numbers, card titles. Semibold, tracking −3% |
| Accent | **Instrument Serif Italic** | 1–4 emotional words inside a headline, via `<span className="text-gradient">` |
| Body / UI | **Geist** | Paragraphs, buttons, forms |
| Utility | **Geist Mono** | Eyebrows, kickers, badges, data labels, step numbers |

**Scale** (fluid, about 1.25 ratio):

| Token | Size | Line height | Use |
|---|---|---|---|
| `text-display-xl` | 44 → 72px | 1.02 | Homepage H1 only |
| `text-display-lg` | 36 → 56px | 1.06 | Page H1 (`PageHero`) |
| `text-display-md` | 30 → 44px | 1.10 | Section H2 (`SectionHeading`) |
| `text-xl` / `text-lg` | 20 / 18px | — | Card titles (font-display) |
| `.lede` | 18px | 1.65 | Section intros |
| `text-sm` | 14px | 1.6 | Card body, UI |
| `.eyebrow` / `.kicker` | 11px mono, +22–24% tracking | — | Section labels, categories |

Rules: headings use `text-wrap: balance`, keep body measure at or under about 65 characters (`max-w-xl` / `max-w-2xl`), and use at most one serif accent per heading.

---

## 4. Spacing & layout

- **4px base unit.** Common steps: 8 / 12 / 16 / 20 / 24 / 32 / 40 / 56.
- **Container:** `.wrap` (max 1280px; gutters 16 / 24 / 32px).
- **Section rhythm:** `.section` (112px mobile, 144px desktop) between homepage sections. Space between sections is the main luxury signal, so don't compress it.
- **Inside cards:** 20–28px padding (`p-5` to `p-7`), with 16px gaps between cards.
- **Grids:** 12-column mental model. Common layouts are 2-up (outcomes), 3-up (trust, demos), 4-up (pain, stats), and asymmetric 0.9fr / 1.1fr for heading + content pairs.
- **Radius:** `rounded-xl` (12px) for controls and icon tiles, `rounded-2xl` (16px) for cards, `rounded-3xl` (24px) for feature panels and CTAs, `rounded-full` for chips and badges.

---

## 5. Components

### Buttons
| Class | Look | When |
|---|---|---|
| `.btn-primary` | Solid `electric-600` (white text 5:1; plain `electric` is only 3.3:1 under white text), inner highlight, blue halo. Hover lifts 2px with a light sheen sweep. Press scales to 97% | The single main action per view |
| `.btn-ghost` | Hairline, translucent. Border brightens on hover | Secondary actions |
| `.btn-premium` | Champagne hairline, never filled | Guarantees, flagship offers (rare) |
| `.btn-lg` | 24 × 14px padding, 15px | Hero and section CTAs |
| `.link` | Electric-300 text, underline draws in from the left | Inline text links |

Every button with a trailing icon nudges it 3px on hover (spring easing). Labels are verbs plus an outcome: "Get a Free Demo", "Try a live demo".

### Cards
- `.card`: hairline border, top-edge highlight, layered shadow, and a **cursor-following spotlight** (via `<Spotlight/>`) that appears on hover.
- A link card (`a.card`) or `.card-hover` also lifts 2px and picks up the electric border plus the `shadow-lift` shadow.
- `.panel`: larger, quieter container for tables and feature blocks.
- `.icon-tile`: 44px tile, electric tint, for feature icons. Trust icons use the champagne variant.

### Badges
`.chip` (neutral tags) · `.badge-premium` (champagne, mono, for "Recommended" or offers) · `.live-dot` (pulsing success dot for anything live).

### Forms
- `.field`: 48px tall, night-950 well, hairline border. Hover brightens the border; focus adds an electric border, a 4px soft ring and a faint glow.
- `aria-invalid="true"` switches to a danger border and ring, with the error text below.
- `.label` sits above the field (never a placeholder-only label), and `.hint` goes underneath.
- Set expectations next to submit: "We usually reply within one business day."

---

## 6. Iconography
- Custom line set (`components/Icon.tsx`): 24px grid, **1.5–1.7 stroke**, round caps and joins, no fills.
- Sizes are 16px inline, 20px in lists and tiles, and 24px in feature tiles.
- Icons always sit in a tile or next to a label, never alone as decoration. Don't use emoji.

---

## 7. Imagery
- **Real product UI first.** Use live demos, dashboards and WhatsApp threads with synthetic data, framed in panels. They are the most persuasive images you have.
- **Nova, the robot mascot,** is used only in the hero and the chat launcher. It makes AI feel friendly without being cartoonish elsewhere.
- **Ambient graphics:** the `NeuralBg` node network, `.grid-bg` and radial electric light pools at 15–20% opacity. Keep them behind content and never compete with text.
- **Texture:** global film grain at 3.5% adds tactile depth.
- **People:** a real founder photo or video only. No stock handshakes, no glowing-brain clichés, no AI-generated faces.

---

## 8. Motion

| Token | Value | Use |
|---|---|---|
| `--dur-fast` | 150ms | Colour and border changes |
| `--dur` | 250ms | Buttons, icon nudges |
| `--dur-slow` | 400ms | Card lift, spotlight, accordion icon |
| 600–700ms | — | Scroll reveals, button sheen |
| `ease-out-expo` | `cubic-bezier(.22,1,.36,1)` | Default for everything |
| `ease-spring` | `cubic-bezier(.34,1.56,.64,1)` | Arrows and plus icons (a small overshoot gives a "tactile" feel) |

**Orchestrated moment:** the hero load sequence (eyebrow, headline, copy, CTAs, trust row, staggered 50–60ms via `<Reveal>`).
**Micro-interactions:** button lift, sheen and press · arrow nudge · card spotlight and lift · link underline draw · FAQ plus rotating to × · counters animating into view · input focus glow · live-dot pulse · sticky mobile CTA sliding up.
Everything collapses to instant under `prefers-reduced-motion`.

---

## 9. Trust devices (visual)
Champagne marks the places where we make a promise: eyebrows, trust tiles, "Recommended" in the comparison, and "Free custom demo · no obligation" on the final CTA. Because champagne appears only there, visitors learn to read it as a commitment.

---

## 10. Do / Don't
- Do keep one filled button per view. Don't place two primaries side by side.
- Do use the serif italic for feeling words ("never clocks out"). Don't put it on whole headlines or body text.
- Do let sections breathe. Don't stack cards edge to edge without a heading.
- Do show real UI. Don't use stock photography or invented logos and testimonials.

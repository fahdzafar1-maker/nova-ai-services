# Conversion Audit: fahdaiservices.com

**Date:** 12 Nov 2026 · **Scope:** the `homepage-conversion-redesign` branch (not yet live) compared with the live site.
**Method:** code review of every public page, a production build, Lighthouse 12.6 (mobile, simulated 4× CPU), live-site checks of canonicals, sitemap and robots, and an end-to-end test of the forms.

## Scorecard (Lighthouse mobile, local production build)

| Page | Before | After this pass | First-load JS before → after |
|---|---|---|---|
| Home | Perf 54 · A11y 89 · BP 100 · SEO 100 | **Perf 62 · A11y 100** · BP 100 · SEO 100 | 172 → 165 kB |
| About | 62 · 96 · 100 · 100 | **63 · 100** · 100 · 100 | 160 → **108 kB** |
| AI Front Desk | 60 · 89 · 100 · 100 | **68 · 100** · 100 · 100 | 155 → **112 kB** |
| Contact | 70 · 97 · 100 · 100 | **77 · 100** · 100 · 100 | 153 → 152 kB |
| Work | – | 61 · 100 · 100 · 100 | 156 → **113 kB** |

Lighthouse performance varies ±10 between runs on the same machine. Treat it as directional, and use real-visitor data (item 9) as the source of truth.

---

## Ranked improvements

Impact = expected effect on enquiries. Effort: S < 1 hour, M = half a day, L = 1–3 days. ✅ = done in this pass.

| # | Issue | Area | Impact | Effort | Status |
|---|---|---|---|---|---|
| 1 | No client proof: zero testimonials, zero client case studies | Credibility | Very high | M (you) | **To do** |
| 2 | The redesign isn't live; the live site still runs the old homepage | All | Very high | S | **To do** |
| 3 | Contact form asks for 7 fields with phone required | Forms | High | S | **To do: A/B test** |
| 4 | No lead magnet or email capture for visitors not ready to talk | Lead gen | High | M | ✅ Scorecard built |
| 5 | No follow-up for leads who don't book | Lead gen | High | M | **To do: n8n sequence (copy in Growth Playbook)** |
| 6 | WhatsApp, email and phone clicks weren't tracked; no `generate_lead` event | Analytics | High | S | ✅ |
| 7 | Hero headline hidden until JavaScript ran (late main paint) | Speed | High | S | ✅ |
| 8 | Main-thread blocking: canvas animation, grain blend, framer-motion on every page | Speed | Medium-high | M | ✅ Partly (see 8b) |
| 9 | No real-user speed data | Speed | Medium | S | **To do** |
| 10 | Caption text failed contrast (3.66:1) in 53 places | Accessibility | Medium | S | ✅ |
| 11 | Invalid list markup; logo link label mismatch | Accessibility | Medium | S | ✅ |
| 12 | No founder photo or video | Credibility | Medium | S (you) | **To do** |
| 13 | Blog and solution pages led with WhatsApp only; no main offer | CTAs | Medium | S | ✅ |
| 14 | Skyline voice demo player silently hidden (video file missing) | Credibility | Medium | S | **To do** |
| 15 | One generic social share image for every page | SEO / social | Medium | M | **To do** |
| 16 | No breadcrumb structured data | SEO | Low-medium | S | ✅ |
| 17 | Only 4 blog posts; thin topical authority | SEO | Medium (long-term) | Ongoing | **To do: content plan** |
| 18 | Search Console / Bing Webmaster status unknown | SEO | Medium | S | **Check** |
| 19 | No Content-Security-Policy header | Security / trust | Low | M | Later |
| 20 | Fallback site URL pointed at the non-www host (prod env var is correct) | SEO hygiene | Low | S | ✅ |

---

## How to fix each open item

### 1. Add client proof (credibility, very high)
**Why:** visitors are about to hand their customers' conversations to an AI built by a remote studio. Real proof from someone like them is the single biggest objection-killer, and the site currently has none, by design, because nothing was invented.
**Do:**
1. Message your 8 monthly clients today using the 5 questions in `docs/PORTFOLIO_PLAYBOOK.md` §3. Aim for 3 written quotes this week.
2. Add them to `TESTIMONIALS` in `lib/site.ts`. They then appear automatically on home, pricing and `/work`.
3. Turn your best client into a `kind: "client"` case study in `lib/portfolio.ts`, with one measured before/after number.
4. Ask 2–3 clients for a Google Business Profile or Clutch review. Third-party reviews also help SEO.

### 2. Ship the redesign (very high)
**Why:** none of this work earns enquiries until it's live.
**Do:** review the branch, then merge `homepage-conversion-redesign` → `main` (Vercel deploys `main`). Before merging, confirm production has `SUPABASE_SERVICE_ROLE_KEY` set. Without it, both forms show "being set up" and save nothing. Test: submit the contact form and the scorecard once on production, then check `/admin/leads`.

### 3. Cut contact-form friction (forms, high)
**Today:** name, email, **phone (required)**, company, service, budget, message (min 10 chars), plus a consent checkbox.
**Do:** run this as an A/B test, not a blind change (you may rely on phone numbers for WhatsApp follow-up):
- Variant B: make phone optional (`lib/validation.ts` `phone` → `.optional().or(z.literal(""))` and remove the `*` in `ContactForm.tsx`), and move company + budget behind a "Add details (optional)" toggle.
- Keep the "We usually reply within one business day" line next to the button.
- Success metric: `form_submit` ÷ `form_start` (both already tracked). Run until each variant has at least 100 form starts.

### 5. Follow up with leads who don't book (high)
**Why:** most scorecard and contact leads won't book on day one. A 5-email sequence turns them into calls later.
**Do:** in n8n (which you already run), add a workflow on the existing lead webhook. When `service` starts with "Lead magnet:", send the sequence in `docs/GROWTH_PLAYBOOK.md` §4 at days 0, 2, 5, 9 and 14, and stop when the lead replies or books. Send from `info@fahdaiservices.com` with SPF/DKIM/DMARC set up. Include an unsubscribe link: the scorecard promises "unsubscribe any time".

### 8b. Remaining speed work (medium)
Done: hero text renders immediately; the canvas animation waits for idle, runs at 30 fps and uses fewer nodes on phones; the grain blend mode is gone; framer-motion is removed from the global path (chat launcher, stat counters, scroll reveals). About, Pricing and Work dropped about 45 kB of JS each.
Next, in order:
1. Replace framer-motion in `SystemViz.tsx` (homepage hero) with CSS keyframes. That removes about 40 kB from the homepage.
2. Disable `NeuralBg` below 768px (it's decorative and the gradient already carries the mood).
3. Reduce `backdrop-blur` on sticky and fixed elements on mobile; it's expensive during scroll.
4. Lazy-load the chat panel (`next/dynamic`) on first open.

### 9. Measure real-user speed (medium)
Enable **Vercel Speed Insights** (Project → Speed Insights → Enable, then `npm i @vercel/speed-insights` and add `<SpeedInsights />` to `app/layout.tsx`). Target: LCP < 2.5 s, INP < 200 ms, CLS < 0.1 at the 75th percentile on mobile.

### 12. Founder photo or video (credibility, medium)
A real face matters most for a remote, founder-led studio. Add a well-lit photo to the founder note on `/about` (it currently shows initials), and ideally a 60-second "here's how we work" video on About and Pricing.

### 14. Fix the Skyline voice demo (medium)
`components/demos/VoiceReceptionist.tsx` plays `/demos/skyline-voice-demo.mp4`, which doesn't exist, so the player hides itself. Copy `skyline-voice-upwork standard.mp4` (repo root, 8 MB) to `public/demos/skyline-voice-demo.mp4`. Ideally compress it to under 3 MB first (HandBrake, 720p, H.264). Hearing the agent is your strongest proof.

### 15. Page-specific share images (medium)
Add `opengraph-image.tsx` files (Next.js `ImageResponse`) for `/ai-front-desk`, `/work/[slug]`, `/blog/[slug]` and `/solutions/[slug]`, showing the page title in the house style. Links shared on WhatsApp and LinkedIn get noticeably more clicks with a specific image.

### 17–18. SEO foundations
- Verify the `www` domain in **Google Search Console** and **Bing Webmaster Tools** (DNS verification), submit `/sitemap.xml`, and check Coverage and Core Web Vitals monthly.
- Publish on the content plan in `docs/GROWTH_PLAYBOOK.md` §6.

### 19. Content-Security-Policy (later)
Add a CSP in `next.config.mjs` covering self, Supabase, Google Analytics and fonts. Test in report-only mode first; it's easy to break the chat or analytics.

---

## What's already strong (keep it)
- **Honesty system:** no invented reviews, prices or results anywhere, plus an AI assistant that can't invent them either. This is a differentiator; say so.
- Clear primary offer and CTA repeated at every decision point; a sticky mobile CTA.
- Transparent pricing with an owner-approved guarantee.
- Thirteen live demos, a rare and powerful proof asset.
- Consent-based first-party analytics, secure forms (honeypot, timing check, rate limits, server validation, RLS).
- SEO basics at 100: titles, descriptions, canonicals, sitemap, robots, FAQ, Service, Article and Organization schema.
- Admin pages are noindexed and blocked in robots.

## What I couldn't verify
- **Phone-width rendering:** the browser window wouldn't go below desktop width. Lighthouse mobile emulation shows no layout shift and no tap-target failures, but check on a real phone before publishing.
- Whether production has `SUPABASE_SERVICE_ROLE_KEY`, `GEMINI_API_KEY`, `N8N_WEBHOOK_URL` and `NEXT_PUBLIC_GA_ID` set.
- Search Console status, and whether GA4 has key events configured.

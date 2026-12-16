# Growth Playbook: consistent leads and sales from fahdaiservices.com

**Goal:** a site that produces qualified enquiries every week without depending on outreach.
**Engine:** search and social bring in problem-aware owners → proof (demos, case studies) builds trust → two capture paths (Free Demo for buyers who are ready, the Scorecard for those who aren't) → n8n nurture → booked calls → fixed quotes.

The funnel, with what tracks each step:

```
Traffic (SEO, LinkedIn, referrals, ads later)
   ↓ page_view
Engagement (demo_start, calculator_use, magnet_start)
   ↓
Capture ── ready: Free Demo form (form_submit, generate_lead) / WhatsApp (whatsapp_click)
       └─ not ready: Lead Response Scorecard (lead_magnet_submit, generate_lead)
   ↓ n8n nurture (5 emails over 14 days)
Booked call → fixed quote → Won (tracked in /admin/leads status)
```

---

## 1. Optimised page copy

### What's written and live on the branch
Homepage, AI Front Desk (pricing), About (customer-transformation story), Work (case studies), the Scorecard, and consistent "Get a Free Demo" CTAs on blog and solution pages.

### Headline variants to test (homepage H1)
| Variant | Copy | Angle |
|---|---|---|
| A (current) | Answer every lead in seconds. *Book more customers* while you sleep. | Outcome |
| B | Every missed call is a customer who *booked someone else.* | Loss aversion |
| C | Your *24/7 front desk*: AI that answers, books and follows up for you. | Category clarity |

### Contact page: copy to reduce anxiety (add above the form)
> **What happens next:** you'll get a reply from the person who'd build your system, usually within one business day. We'll ask a few questions, show you a demo built around your enquiries and send a fixed quote. No obligation, and we never share your details.

### Meta titles to adopt (≤ 60 chars, keyword first)
| Page | Title |
|---|---|
| `/` | AI Receptionist & Business Automation Agency · Fahd AI Services |
| `/ai-front-desk` | AI Front Desk: Plans & Pricing (from $1,500) |
| `/about` | About Us: Founder-Led AI Automation |
| `/work` | AI Automation Case Studies & Work |
| `/resources/lead-response-scorecard` | Free Lead Response Scorecard (2-Minute Self-Check) |

---

## 2. Lead magnets and email capture

### Live: the Lead Response Scorecard (`/resources/lead-response-scorecard`)
12 checks → instant score → **name + email** unlocks a personalised action plan. Leads are saved as normal form leads (visible in `/admin/leads` with their score and gaps) and fire the n8n webhook.
**Placements today:** blog index, the end of every blog post, every solution page, and the footer.
**Add next:**
- Homepage: a one-line text link under the FAQ ("Not ready to talk? Take the 2-minute scorecard").
- Chat assistant (Nova): offer the scorecard when a visitor says they're "just looking".
- Exit intent on desktop for blog and solution pages only (never on pricing or contact).

### Next lead magnets (in order)
1. **AI Receptionist Cost Calculator (gated PDF quote breakdown):** builds on your two cost articles and captures the people researching price.
2. **The 20 Questions Your AI Receptionist Must Answer (industry templates):** dental, real estate and HVAC versions, a natural follow-on to the scorecard.
3. **Free Missed-Call Audit (service magnet):** with permission, you call or message the prospect's business after hours and send a short Loom of what happened. High effort and very high conversion; use it for outbound and LinkedIn.

---

## 3. Internal linking map

| From | Link to | Anchor style |
|---|---|---|
| Every blog post | Matching solution page + Scorecard + Free Demo | "AI receptionist for dental clinics" |
| Solution pages | Matching demo, related solutions, cost guides, Scorecard | Already in place |
| Homepage comparison | `/ai-front-desk#pricing` | ✅ "See AI Front Desk pricing" |
| Homepage trust | `/work` | ✅ "Read the case studies" |
| Pricing FAQs | Relevant cost articles | "what an AI receptionist really costs" |
| Case studies | Matching solution page and demo | ✅ demo; **add solution links** |
| About | Work, Demos, Blog | ✅ |
| Scorecard action plan | 10 solution, demo and blog pages | ✅ |

Rule: every new article links to **one** solution page (the money page) and the Scorecard; every solution page links back to its two best articles.

---

## 4. Nurture email sequence (n8n): copy ready to paste

Trigger: new lead where `service` starts with "Lead magnet:". Stop on reply, on booking, or on unsubscribe. Every email is plain text, signed by Fahd, with one link.

**Day 0 · Subject: Your lead response score ({{score}}/12)**
> Hi {{name}}, thanks for taking the scorecard. You scored {{score}}/12. The fastest win in your plan is usually the first gap on the list: {{gap_1}}. If you want, reply with "demo" and I'll show you exactly how we'd fix it for your business. No pitch deck, just a working example. — Fahd

**Day 2 · Subject: The 11pm problem**
> Most owners I talk to aren't short of leads. They're short of hours. Calls during jobs, WhatsApps overnight, follow-ups that never happen. Here's a 1-minute demo of an AI receptionist handling exactly that: {{demo_link}}. Worth a look before your next busy week.

**Day 5 · Subject: What it actually costs**
> The question I get most is price. Here's an honest breakdown, including the third-party costs most providers leave out: https://www.fahdaiservices.com/blog/ai-receptionist-cost. Our plans start from $1,500 setup; the exact number is fixed in writing before we start.

**Day 9 · Subject: How we build it (so it doesn't embarrass you)**
> The fear is always "what if the AI says something wrong?" Ours answers only from information you approve and hands anything else to your team. Here's how one build works, start to finish: https://www.fahdaiservices.com/work. Reply with any question; it comes straight to me.

**Day 14 · Subject: Close the loop?**
> Last note from me. If fixing the gaps on your scorecard is on your list this quarter, I can show you a demo built around your own enquiries, free and with no obligation: https://www.fahdaiservices.com/contact?type=demo. If not, no problem. Reply "stop" and I won't email again.

Measure: open rate (target > 40% for plain text), reply rate, and demo requests attributed to the sequence.

---

## 5. SEO improvements

**Done:** titles, descriptions and canonicals on every page; sitemap including the scorecard and case studies; FAQPage, Service, Organization, AboutPage, Article and BreadcrumbList schema; robots blocks admin and API; the fallback URL now matches the www canonical.

**Next:**
1. Search Console and Bing Webmaster: verify, submit the sitemap, and watch "Queries" monthly to find which pages are close to page 1.
2. Page-specific social images (`opengraph-image.tsx`) for pricing, work, blog and solutions.
3. **Google Business Profile** (service-area business), with reviews from your clients. This is local and trust signal, and free.
4. Expand solution pages from 10 to 20: law firms, property management, auto repair, gyms, salons, physiotherapy, plumbing, roofing, veterinary, car dealerships. Each one is an industry × channel combination with a matching demo or example flow.
5. `HowTo` schema on process articles; `Review` and `AggregateRating` **only** once you have real third-party reviews.
6. Link-building: listings (Clutch, GoodFirms, n8n creator profile), guest posts in vertical trade publications, and podcast appearances (see the Portfolio Playbook).

---

## 6. Blogging and content marketing

### Topic clusters (pillar → supporting posts)
| Pillar (money page) | Supporting posts to write |
|---|---|
| AI receptionist (`/ai-front-desk`) | AI receptionist vs answering service · How AI receptionists handle difficult callers · Setting up after-hours call handling · AI receptionist for small business: buyer's checklist |
| WhatsApp automation | WhatsApp Business API vs WhatsApp Business app · WhatsApp booking bot for clinics · WhatsApp message templates that get replies |
| Lead response | Speed-to-lead: why the first reply wins · Follow-up sequences that don't annoy · How to measure response time |
| n8n automation | n8n vs Zapier vs Make for small business · 5 n8n workflows every service business should run · Error handling in n8n (expert, link magnet) |
| Industry | AI receptionist for dental clinics: setup guide · Real estate lead qualification on WhatsApp · HVAC after-hours emergency call handling |

**Cadence:** 2 posts a month (one pillar-support, one industry). Every post: real sources, one diagram or screenshot, a link to its money page, and the Scorecard CTA (automatic).

### Distribution (each post gets used 5×)
1. A LinkedIn post (Challenge → Strategy → Execution → Results format).
2. A 30–60 second screen recording of the matching demo (LinkedIn, YouTube Shorts, Instagram).
3. A WhatsApp broadcast to past enquiries (opt-in only).
4. One reply in a relevant community (n8n forum, r/smallbusiness, industry Facebook groups) where it genuinely answers a question.
5. A section of the next nurture email.

---

## 7. Analytics and conversion tracking

### Event dictionary (all consent-gated, first-party plus GA4 when `NEXT_PUBLIC_GA_ID` is set)
| Event | Fires when | GA4 key event? |
|---|---|---|
| `generate_lead` | Contact form or scorecard saved successfully | **Yes, primary conversion** |
| `form_submit` / `form_start` | Contact form success / first keystroke | form_submit: yes |
| `lead_magnet_submit` / `magnet_start` | Scorecard unlocked / first tick | submit: yes |
| `whatsapp_click` / `email_click` / `phone_click` | Any contact link, site-wide | **Yes** (WhatsApp is a main channel) |
| `cta_click` | Any link to `/contact` | No (diagnostic) |
| `ai_lead` | Nova saved a lead with consent | Yes |
| `demo_start` / `demo_complete` / `demo_lead` | Demo engagement → later lead | demo_lead: yes |
| `calculator_use` | Revenue-leak calculator touched | No |

### Setup checklist
1. GA4 → Admin → Events → mark `generate_lead`, `whatsapp_click`, `ai_lead` and `demo_lead` as **key events**.
2. If you run Google Ads: import the GA4 key events as conversions. For Meta ads, add the Pixel/Conversions API **only behind the same consent** and fire `Lead` on `generate_lead`.
3. Add UTM parameters to every link you post (LinkedIn, email, WhatsApp) so `/admin/analytics` and GA4 show which channel produces leads.
4. Weekly in `/admin`: leads by source, form starts vs submits, and demo views → leads.
5. Close the loop: update each lead's status (Contacted → Qualified → Proposal Sent → Won) in `/admin/leads`. Revenue per channel is the number that matters.

---

## 8. A/B testing plan (one test at a time, about 2–4 weeks each)

Use Vercel's Flags SDK or a simple cookie split in middleware; the primary metric is `generate_lead` per visitor.

| # | Test | Hypothesis | Primary metric |
|---|---|---|---|
| 1 | Contact form: phone optional + collapsed extras | Fewer required fields → more submissions, without hurting quality | form_submit ÷ form_start |
| 2 | Homepage H1 (A vs B, loss aversion) | Naming the loss lifts demo requests from problem-aware visitors | generate_lead / visitor |
| 3 | Primary CTA label: "Get a Free Demo" vs "See It Built for My Business" | A more specific promise beats a generic one | CTA click-through |
| 4 | Pricing: show monthly first vs setup first | A lower visible number reduces sticker shock | Pricing → contact rate |
| 5 | Scorecard gate: before score vs after score (current) | Showing the score first increases completion more than it reduces capture | lead_magnet_submit / magnet_start |

Run a test only on pages with enough traffic (about 1,000+ visitors per variant). Until then, use the time on content and proof instead.

---

## 9. The 90-day roadmap (highest ROI first)

### Days 1–14: ship and prove
| Task | Owner | Why |
|---|---|---|
| Review and merge this branch; confirm prod env keys; test both forms on prod | You + me | Nothing converts until it's live |
| Collect 3 client quotes and 1 case study with a measured number | You | Biggest credibility gap |
| Fix the Skyline voice video (copy and compress into `public/demos/`) | Me | Strongest proof asset is currently hidden |
| Founder photo on About | You | A face for a remote studio |
| GA4 key events + Search Console + Bing verification | Me + you | Can't improve what isn't measured |
| Enable Vercel Speed Insights | Me | Real-user speed data |

### Days 15–45: capture and nurture
| Task | Why |
|---|---|
| Build the 5-email n8n nurture (copy in §4) with SPF/DKIM/DMARC | Turns scorecard leads into calls |
| Start A/B test #1 (contact-form friction) | Quickest measurable lift |
| Google Business Profile + 3 client reviews; Clutch profile | Third-party trust + local SEO |
| Remaining speed work (8b in the audit) | Mobile users and Core Web Vitals |
| Publish 2 posts (AI receptionist vs answering service; n8n vs Zapier vs Make) | Start the topic clusters |
| Weekly LinkedIn: 1 case-study post + 1 demo clip | Distribution while SEO builds |

### Days 46–90: compound
| Task | Why |
|---|---|
| 4 more posts (industry guides) + 4 new solution pages | Grow search footprint around money pages |
| Second lead magnet (industry question templates) | More entry points |
| Page-specific social images | Higher click-through on shared links |
| A/B test #2 (homepage headline) | Lift the top of the funnel |
| Monthly review: Search Console queries → refresh the 3 pages ranking 8–20 | Cheapest SEO wins |
| Ask every new client for a quote at launch + a measured result at 60 days | Proof becomes a habit |

### Targets to track (set your baselines in week 2)
- Visitor → lead conversion: track weekly. The target is +30% within 90 days of launch compared with the week-2 baseline.
- Scorecard completion → email capture rate.
- Leads → booked calls → won, by source.
- Organic clicks (Search Console), month on month.

These are targets to measure against, not predictions.

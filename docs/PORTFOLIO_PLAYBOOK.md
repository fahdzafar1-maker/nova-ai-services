# Portfolio Playbook: turning delivered work into authority

The `/work` pages are built. What makes them persuasive is **real client evidence**, which only you can supply.
This guide covers what to collect, how to collect it, and where to put it.

Data lives in `lib/portfolio.ts` (case studies, awards, certifications, media) and `lib/site.ts` (`TESTIMONIALS`).
Sections for client feedback and recognition stay **hidden until they have real entries**, so the site never shows an empty or fake block.

---

## 1. What's published now (and why it's labelled)

| Case study | Label | Why it's credible |
|---|---|---|
| Client Hunter lead engine | In-house system | Real workflow, real screenshot, facts from the workflow itself (19 nodes, 20 cities, 12 per run, 5 emails/day) |
| Real estate AI front desk (Skyline) | Reference build | Real tools (Vapi, WhatsApp Business API, Pinecone, n8n), working public demo. Skyline is a demo brand, and the page says so |
| Three AI-enabled websites | Reference build | Three live, inspectable sites |
| Fahd AI Services platform | In-house system | The site itself: 13 demos, 10 solution pages, 8 admin modules |

Labelling reference builds honestly *increases* trust. Buyers who later find out a "client" was a demo brand stop believing everything else.

**Priority #1:** turn 2–3 of your 8 monthly clients into `kind: "client"` case studies. One real client story with a measured result outweighs every reference build.

---

## 2. Case study intake (send this to yourself after each project)

Copy into a doc per client, fill it in, then add it to `CASE_STUDIES`.

```
CLIENT & PERMISSION
- Can we name you? Yes / anonymised as "<industry> in <city/country>" / no publishing
- Can we show screenshots (with customer data blurred)?  Can we quote you?

CHALLENGE (their words)
- What was happening before? What did it cost: missed calls/week, reply time, hours spent, lost bookings?
- Why now? What had they already tried?

STRATEGY
- 3–4 key decisions we made and why (channels chosen, what was NOT automated, handoff rules)

EXECUTION
- Steps in order · tools/stack · timeline (kickoff → launch) · what the client had to do

RESULTS (measured, with dates and source)
- Baseline (30 days before) vs. after (30–90 days after) for 2–4 of the metrics in §4
- Source of each number (CRM export, call logs, WhatsApp analytics, booking system)
- Unexpected wins (staff time freed, fewer complaints, new hours covered)

FEEDBACK
- The 5 questions in §3, answered in writing
```

## 3. Client feedback that sells (ask these exactly)

Generic praise ("Great to work with!") does nothing. Ask questions that produce **before → after** quotes:

1. What was the situation before we worked together?
2. What almost stopped you from going ahead? *(This becomes objection-handling copy.)*
3. What's different now? Give one number if you can.
4. What would you tell another [industry] owner considering this?
5. Can we use your name, role, company and photo?

Use the *answer to Q3* as the `result` line and the best 1–2 sentences as the `quote`.
Get a **video** version where possible: 30–60 seconds recorded on a phone beats any polished quote.
Add to `TESTIMONIALS` in `lib/site.ts`. Add one quote per case study via its `feedback` field.

## 4. Measurable achievements to track for every client

Measure a **30-day baseline before launch**. Without it, you can never prove a result.

| Metric | Source | Why it persuades |
|---|---|---|
| Enquiries answered after hours / month | Call logs, WhatsApp, AI transcripts | Directly shows recovered demand |
| Median first-response time (before → after) | CRM / inbox timestamps | "From 3 hours to 20 seconds" is the most quotable result in this market |
| Bookings created by the AI / month | Calendar, booking system | Ties the system to revenue |
| No-show rate (before → after reminders) | Booking system | Easy, credible improvement |
| Staff hours saved / week | Client estimate, confirmed in writing | Justifies the monthly fee |
| % of conversations fully handled without a human | AI logs | Shows capability and safety (with the handoff rate) |
| Revenue from AI-booked jobs | Client's CRM | The strongest number. Only publish with explicit approval |

Publish a metric only with its **period** and **source** (for example "first 60 days, from the client's CRM"). Use the `note` field on each `Metric`.

## 5. Compelling visuals per case study

- **Hero image:** a real screen, such as an n8n workflow, CRM view, WhatsApp thread or dashboard, with customer names blurred (the site already does this for Facebook comments).
- **Before/after:** a screenshot of the old inbox or a missed-calls list next to the new dashboard.
- **Short video (15–60s):** a real call or chat. You already have `skyline-voice-upwork standard.mp4` (repo root). Copy it to `public/demos/skyline-voice-demo.mp4` and the Skyline demo's "Hear the live agent" player starts working; right now it hides itself because that file is missing.
- **Architecture diagram:** channels → AI → n8n → CRM/calendar → team, which shows expertise without exposing data.
- **Results card:** 2–4 big numbers in the house style. The case study page renders `metrics` this way automatically.

## 6. Certifications worth earning (cheap, fast, relevant)

Add each to `CREDENTIALS.certifications` with a verification link once you hold it.

- **Meta Business Verification** for your business portfolio (already in progress via domain verification). Show "Meta-verified business" only once it is approved.
- **n8n:** a published creator profile or verified templates in the n8n template library. Public templates double as proof of expertise.
- **Google Cloud: Generative AI Leader**, or the free Google "Introduction to Generative AI" learning path badges.
- **Microsoft Applied Skills / Azure AI Fundamentals (AI-900):** inexpensive and widely recognised by corporate buyers.
- **Platform partner programmes** relevant to what you build: Vapi, Twilio, WhatsApp Business Solution Provider partners, HubSpot Solutions Partner (once you have HubSpot clients).
- **Freelance platform badges** (Upwork Top Rated / Expert-Vetted), with the profile linked, if you hold them.

## 7. Awards and media: a realistic path for a small studio

**Awards** (add to `CREDENTIALS.awards` only when won or shortlisted, with a link):
- **Clutch / GoodFirms:** create profiles and collect 3–5 verified client reviews. These lead to "Top AI Company in Pakistan" style badges, which are the most achievable third-party recognition.
- Local and regional: Pakistan Software Houses Association (P@SHA) ICT Awards, KP IT Board / KPITB startup programmes, national incubator showcases.
- Platform community awards: n8n community challenges, hackathons hosted by AI platforms.

**Media features** (add to `CREDENTIALS.media` with the link):
- Guest articles in vertical trade outlets (dental practice management, HVAC contractor and real estate agent publications) built from your existing blog research.
- Podcasts for small-business owners and automation (n8n community podcast, local tech podcasts).
- Your four sourced guides are pitchable: offer them as data-backed expert commentary. HARO-style services (Qwoted, Featured.com) connect experts with journalists.
- LinkedIn: publish one Challenge → Strategy → Execution → Results post per case study. It is the cheapest authority channel there is.

## 8. Credibility indicators already live

Registered LLP (SECP and NTN, shown in the footer and on `/work`) · founder named · 13 public demos · 4 sourced articles · transparent pricing · a 30-day tuning guarantee · honest labelling of every project · consent-first AI assistant.

**Next, in order of impact:** 1 real client case study → 3 client quotes → a founder photo or video on About and `/work` → Clutch reviews → one certification → one media feature.

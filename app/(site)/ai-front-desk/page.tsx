import type { Metadata } from "next";
import Link from "next/link";
import { NeuralBg } from "@/components/NeuralBg";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { Icon } from "@/components/Icon";
import { Faq, faqJsonLd, type FaqItem } from "@/components/Faq";
import { LeakCalculator } from "@/components/home/LeakCalculator";
import { MobileCtaBar } from "@/components/home/MobileCtaBar";
import { SITE, PRIMARY_CTA, TESTIMONIALS } from "@/lib/site";
import { PLANS, usd } from "@/lib/pricing";

// Premium service page: problem → solution → benefits → proof → value → pricing → guarantee → process → objections → action.
// Rule: only real facts. Prices and the 30-day tuning guarantee are owner-approved (lib/pricing.ts). No invented reviews or results.

const launch = PLANS[0];
const growth = PLANS[1];

export const metadata: Metadata = {
  title: "AI Front Desk: Plans & Pricing",
  description: `A done-for-you AI receptionist that answers calls, WhatsApp and website chat 24/7, books appointments and follows up on every lead. Plans from ${usd(launch.setup!)} setup. 30-day tuning included.`,
  alternates: { canonical: "/ai-front-desk" },
};

const PAINS = [
  { icon: "phone", title: "You pay for leads, then miss them", text: "Ads, SEO and referrals cost real money. A call that rings out at 7pm or a WhatsApp answered the next morning throws that spend away." },
  { icon: "chat", title: "The fastest reply usually wins", text: "Customers often contact several businesses at once. Whoever answers first and offers a time is in the best position to win the booking." },
  { icon: "user", title: "Your best people are stuck on repeat", text: "Hours, prices, availability, directions. Skilled staff answer the same questions all day instead of serving the customer in front of them." },
];

const FLOW = [
  { time: "10:42 pm", title: "A new customer calls", text: "The AI receptionist answers straight away, in your business's name and tone." },
  { time: "10:44 pm", title: "Qualified in a natural conversation", text: "It asks your questions: service needed, location, urgency, budget." },
  { time: "10:45 pm", title: "Booked into a real free slot", text: "It offers times from your calendar and confirms the booking with the customer." },
  { time: "10:45 pm", title: "Logged in your CRM", text: "Contact details, a summary and the transcript land where your team works." },
  { time: "Next day", title: "Reminder sent", text: "An automatic reminder with an easy way to confirm or reschedule." },
  { time: "8:00 am", title: "Your team's morning summary", text: "New leads, bookings and anything that needs a human, in one message." },
];

const BENEFITS = [
  { icon: "bolt", title: "Every enquiry answered in seconds", text: "Calls, WhatsApp and website chat, 24 hours a day, including evenings, weekends and holidays." },
  { icon: "calendar", title: "More bookings, fewer no-shows", text: "Customers book while they're still interested, and reminders bring them back on the day." },
  { icon: "target", title: "No lead left without a follow-up", text: "Anyone who doesn't book gets polite, timed follow-ups until they reply or opt out." },
  { icon: "user", title: "Your team does the human work", text: "Routine questions are handled. Sensitive, complex or high-value conversations go straight to a person." },
  { icon: "chart", title: "A pipeline you can actually see", text: "Every conversation, lead and booking in your CRM and dashboard, with a daily summary." },
  { icon: "shield", title: "Peace of mind, built in", text: "Answers come only from information you approve, with error alerts and monitoring on every workflow." },
];

const PROOF = [
  { href: "/demos/skyline-voice-receptionist", label: "Call-style voice receptionist", icon: "phone" },
  { href: "/demos/skyline-whatsapp-bot", label: "WhatsApp booking agent", icon: "whatsapp" },
  { href: "/demos/clinic-ai-receptionist", label: "Clinic receptionist & booking", icon: "calendar" },
];

const PROCESS = [
  { n: "01", title: "Free custom demo", text: "A short discovery in writing or on a call. We show you how the front desk would handle your real enquiries." },
  { n: "02", title: "Fixed quote in writing", text: "Scope, timeline and price agreed upfront. No work starts until you approve it." },
  { n: "03", title: "Build & test together", text: "We build in stages and you test with real scenarios before a single customer sees it." },
  { n: "04", title: "Launch + 30-day tuning", text: "Go live, then we review conversations and fine-tune answers and flows for 30 days at no extra cost." },
];

const EVERY_PLAN = [
  "30-day tuning guarantee",
  "Written fixed quote before work starts",
  "You test it before customers do",
  "Answers only from information you approve",
  "Human handoff rules",
  "Documentation and handover notes",
];

const FAQS: FaqItem[] = [
  { q: "Why does this cost more than a $50-a-month chatbot tool?", a: "A chatbot tool gives you software and leaves the building, connecting, testing and upkeep to you. The AI Front Desk is a finished system: designed around how your business takes enquiries, trained on your information, connected to your calendar and CRM, tested with you, then monitored and improved. You're paying for an outcome, every enquiry answered and booked, not for a login." },
  { q: "What does the monthly fee cover?", a: "Keeping your front desk working and getting better: monitoring and error alerts, support, fixes when connected tools change, and answer improvements. The Growth plan also includes a monthly review of conversations." },
  { q: "What isn't included in the price?", a: "Third-party usage that depends on your volume, such as phone minutes, WhatsApp conversation fees and AI model usage. Your written quote spells these out before you approve anything, so there are no surprises." },
  { q: "Can I start small and add more later?", a: "Yes. You can start with Launch on the channel where you lose the most enquiries, then add channels, follow-ups and CRM automation once you've seen it working." },
  { q: "Will it sound robotic or put customers off?", a: "It uses natural voices and conversational language in your tone, keeps answers short, and hands over to a person whenever it should. You test every flow before launch, and you can try our live demos right now to judge for yourself." },
  { q: "What if it gives a customer a wrong answer?", a: "It answers only from information you approve. Anything outside that, it takes the customer's details and passes them to your team with the full conversation instead of guessing. During the 30-day tuning period we review conversations and close any gaps." },
  { q: "How long until it's live?", a: "The timeline is part of your written quote and depends on channels and integrations. We build in stages, so you see working pieces early." },
  { q: "What happens after the 30-day tuning period?", a: "Your monthly plan continues: monitoring, error alerts, support and improvements. On Growth, we also review conversations every month and refine answers." },
  { q: "You're based in Pakistan. Will time zones be a problem?", a: `We work async-first with written updates and recorded demos, which is how we already serve ${SITE.stats[1].value} international clients on monthly services. Once live, your front desk works in your time zone, around the clock.` },
  { q: "Is my customers' data safe?", a: "We build with access controls, collect only what the workflow needs, and keep your data in your own accounts where possible.", link: { href: "/privacy", label: "Read the privacy policy" } },
];

export default function AiFrontDeskPage() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "AI Front Desk",
      serviceType: "AI receptionist and business automation",
      provider: { "@type": "Organization", name: SITE.name, url: SITE.url },
      areaServed: "Worldwide",
      description: metadata.description,
      offers: PLANS.filter((p) => p.setup).map((p) => ({
        "@type": "Offer",
        name: `${p.name} plan`,
        description: `${p.tagline} From ${usd(p.setup!)} setup plus ${usd(p.monthly!)} per month.`,
        price: p.setup,
        priceCurrency: "USD",
        url: `${SITE.url}/ai-front-desk#pricing`,
      })),
    },
    faqJsonLd(FAQS),
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* HERO — the outcome, the price signal, and two ways forward */}
      <section className="relative -mt-[72px] overflow-hidden pt-[72px]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_70%_at_50%_0%,rgba(61,139,255,.18),transparent_65%)]" />
        <div className="grid-bg absolute inset-0" />
        <NeuralBg density={22} className="opacity-70" />
        <div className="wrap relative pb-20 pt-16 text-center sm:pt-24">
          <Reveal><p className="eyebrow justify-center">AI Front Desk · done for you</p></Reveal>
          <Reveal delay={0.05}>
            <h1 className="h-display mx-auto mt-6 max-w-5xl text-display-xl">
              A front desk that answers every enquiry, <span className="text-gradient">books the job</span> and never takes a day off.
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="lede mx-auto mt-6 max-w-2xl text-silver">
              We design, build and run an AI receptionist across your phone, WhatsApp and website. It answers in seconds, qualifies
              the customer, books a real slot in your calendar and follows up, so no enquiry you paid for goes to waste.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Link href={PRIMARY_CTA.href} className="btn-primary btn-lg">{PRIMARY_CTA.label} <Icon name="arrow" className="h-4 w-4" /></Link>
              <a href="#pricing" className="btn-ghost btn-lg">See plans & pricing</a>
            </div>
            <p className="mt-4 text-sm text-silver-400">Plans from {usd(launch.setup!)} setup. Free demo first, no obligation.</p>
          </Reveal>
          <Reveal delay={0.24}>
            <ul className="mt-10 flex flex-wrap justify-center gap-x-7 gap-y-3 text-sm text-silver-400">
              {[["check", "30-day tuning included"], ["calendar", "Books into your real calendar"], ["user", "Human handoff built in"], ["globe", `${SITE.stats[1].value} international clients on monthly plans`]].map(([i, t]) => (
                <li key={t} className="flex items-center gap-2"><Icon name={i} className="h-4 w-4 text-champagne" />{t}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* PROBLEM — reframe the cost: missed enquiries waste money already spent */}
      <section className="wrap section">
        <SectionHeading center eyebrow="The problem" title={<>Every missed enquiry is <span className="text-gradient">money you already spent</span></>} intro="You don't have a lead problem. You have a response problem, and it gets more expensive the more you invest in marketing." />
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {PAINS.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.06}>
              <div className="card h-full p-6 sm:p-7">
                <span className="grid h-11 w-11 place-items-center rounded-xl border border-rose-300/20 bg-rose-400/10 text-rose-300"><Icon name={p.icon} /></span>
                <h3 className="mt-5 font-display text-lg font-semibold text-white">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-silver-400">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* SOLUTION — make the product concrete with one enquiry, start to finish */}
      <section className="section relative overflow-hidden border-y border-white/[0.06] bg-night-900/60 py-24">
        <div className="grid-bg absolute inset-0 opacity-50" />
        <div className="wrap relative grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading eyebrow="The solution" title={<>Your AI Front Desk, <span className="text-gradient">working the night shift</span></>} intro="One connected system that answers, qualifies, books, logs and follows up, then tells your team only what needs a human." />
            <ul className="mt-8 flex flex-wrap gap-2">
              {["AI voice receptionist", "WhatsApp", "Website chat", "Your calendar", "Your CRM", "Reminders", "Daily summary"].map((t) => <li key={t} className="chip !px-3.5 !py-1.5 !text-xs">{t}</li>)}
            </ul>
          </div>
          <div>
            <p className="kicker">Example: how a late-night enquiry is handled</p>
            <ol className="relative mt-6 space-y-4 before:absolute before:bottom-6 before:left-[19px] before:top-6 before:w-px before:bg-gradient-to-b before:from-electric/60 before:via-electric/20 before:to-transparent">
              {FLOW.map((f, i) => (
                <Reveal key={f.title} delay={i * 0.05}>
                  <li className="relative flex gap-5">
                    <span className="relative z-10 mt-4 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-electric/30 bg-night-950 font-mono text-xs text-electric-300">{i + 1}</span>
                    <div className="card flex-1 p-5">
                      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-champagne">{f.time}</p>
                      <h3 className="mt-1 font-display text-base font-semibold text-white">{f.title}</h3>
                      <p className="mt-1 text-sm text-silver-400">{f.text}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* BENEFITS — outcomes the buyer is really paying for */}
      <section className="wrap section">
        <SectionHeading center eyebrow="What you get" title="Outcomes, not just software" />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map((b, i) => (
            <Reveal key={b.title} delay={i * 0.05}>
              <div className="card h-full p-6">
                <span className="icon-tile"><Icon name={b.icon} className="h-5 w-5" strokeWidth={1.5} /></span>
                <h3 className="mt-5 font-display text-lg font-semibold text-white">{b.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-silver-400">{b.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-10 flex flex-col items-center gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6 text-center sm:flex-row sm:justify-between sm:text-left">
          <p className="text-silver"><b className="text-white">Don't take our word for it.</b> Try the same technology in a live demo:</p>
          <ul className="flex flex-wrap justify-center gap-2">
            {PROOF.map((p) => (
              <li key={p.href}><Link href={p.href} className="btn-ghost !py-2.5"><span className="live-dot" aria-hidden="true" /> {p.label}</Link></li>
            ))}
          </ul>
        </div>
      </section>

      {/* VALUE — justify the price before showing it */}
      <section className="wrap section" id="value">
        <SectionHeading eyebrow="The maths" title={<>Why it <span className="text-gradient">pays for itself</span></>} intro="A premium system only makes sense if it earns more than it costs. Here's how to check that for your business." />
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {[
            { big: "168", unit: "hrs/week", text: "Your front desk covers every hour of the week. A full-time receptionist covers about 40." },
            { big: "1", unit: "booking/month", text: `If your average customer is worth ${usd(growth.monthly!)} or more, one extra booking a month covers the Growth plan's monthly fee.` },
            { big: "0", unit: "sick days", text: "No holidays, no notice periods, no hiring or training. It's the same quality answer at 3am and 3pm." },
          ].map((s) => (
            <div key={s.unit} className="card p-6">
              <p className="font-display text-5xl font-semibold tracking-tight text-white">{s.big}<span className="ml-1.5 font-mono text-sm font-normal tracking-normal text-champagne">{s.unit}</span></p>
              <p className="mt-3 text-sm leading-relaxed text-silver-400">{s.text}</p>
            </div>
          ))}
        </div>
        <p className="kicker mt-14">Run your own numbers</p>
        <Reveal className="mt-4"><LeakCalculator /></Reveal>
      </section>

      {/* PRICING — anchored, transparent, one recommended plan */}
      <section className="wrap section scroll-mt-24" id="pricing">
        <SectionHeading center eyebrow="Plans & pricing" title={<>Transparent pricing, <span className="text-gradient">fixed before we start</span></>} intro="Every plan has a one-time setup to design, build and test your front desk, plus a monthly plan that keeps it monitored, supported and improving." />
        <div className="mt-14 grid items-stretch gap-5 lg:grid-cols-3">
          {PLANS.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.06}>
              <div className={`card relative flex h-full flex-col p-7 ${p.recommended ? "border-champagne/40 shadow-lift lg:-my-4 lg:py-11" : ""}`}>
                {p.recommended && <span className="badge-premium absolute -top-3 left-7">Recommended</span>}
                <h3 className="font-display text-2xl font-semibold text-white">{p.name}</h3>
                <p className="mt-1 text-sm text-silver-400">{p.tagline}</p>
                <div className="mt-6 border-y border-white/[0.07] py-5">
                  {p.setup ? (
                    <>
                      <p className="flex items-baseline gap-2"><span className="text-sm text-silver-400">from</span><span className="font-display text-4xl font-semibold tracking-tight text-white">{usd(p.setup)}</span></p>
                      <p className="mt-1 text-sm text-silver-400">one-time setup, then <b className="text-white">{usd(p.monthly!)}/month</b></p>
                    </>
                  ) : (
                    <>
                      <p className="font-display text-4xl font-semibold tracking-tight text-white">Custom</p>
                      <p className="mt-1 text-sm text-silver-400">fixed quote after discovery</p>
                    </>
                  )}
                </div>
                <p className="mt-5 text-sm text-silver"><b className="text-white">Best for:</b> {p.bestFor}</p>
                <ul className="mt-5 flex-1 space-y-3 text-sm">
                  {p.includes.map((inc) => (
                    <li key={inc} className="flex gap-2.5 text-silver"><Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-electric-300" />{inc}</li>
                  ))}
                </ul>
                <Link href={`/contact?plan=${p.id}`} className={`${p.recommended ? "btn-primary" : "btn-ghost"} btn-lg mt-8 w-full`}>
                  {p.setup ? `Start with ${p.name}` : "Talk to us about Scale"} <Icon name="arrow" className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-12 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6">
          <p className="kicker">Included in every plan</p>
          <ul className="mt-4 grid gap-x-6 gap-y-3 text-sm text-silver sm:grid-cols-2 lg:grid-cols-3">
            {EVERY_PLAN.map((t) => <li key={t} className="flex items-center gap-2.5"><Icon name="check" className="h-4 w-4 shrink-0 text-champagne" />{t}</li>)}
          </ul>
        </div>
        <p className="mx-auto mt-6 max-w-3xl text-center text-xs leading-relaxed text-silver-600">
          Prices in USD are starting points; your exact fixed quote depends on channels, integrations and volume. Third-party usage
          (phone minutes, WhatsApp conversation fees, AI model usage) depends on your volume and is set out in your quote before you approve it.
        </p>
      </section>

      {/* GUARANTEE — the risk reversal the owner has approved */}
      <section className="wrap section">
        <div className="panel grid items-center gap-10 border-champagne/25 p-8 sm:p-12 lg:grid-cols-[auto_1fr]">
          <div className="mx-auto grid h-36 w-36 place-items-center rounded-full border border-champagne/40 bg-champagne/[0.05] text-center shadow-[0_0_60px_-20px_rgba(217,191,140,.5)]">
            <div>
              <p className="font-display text-5xl font-semibold leading-none text-champagne-300">30</p>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-champagne">day tuning</p>
            </div>
          </div>
          <div>
            <p className="eyebrow">Our guarantee</p>
            <h2 className="h-display mt-4 text-display-md">We keep tuning until it <span className="text-gradient">sounds like your best receptionist</span></h2>
            <p className="lede mt-5 max-w-2xl">
              For the first 30 days after launch, we review real conversations and fine-tune answers, booking flows and integrations
              at no extra cost. If a customer asks something it handles badly, we fix it.
            </p>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-silver">
              {["Fixed quote agreed before work starts", "You test before customers do", "Error alerts on every workflow"].map((t) => (
                <li key={t} className="flex items-center gap-2"><Icon name="check" className="h-4 w-4 text-champagne" />{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* PROCESS — make the first step feel small */}
      <section className="wrap section">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHeading eyebrow="How it works" title="From free demo to live front desk" intro="You always know what's being built, what it costs and when it goes live. We work async-first, with written updates and recorded demos." />
            <Link href={PRIMARY_CTA.href} className="btn-primary btn-lg mt-8">Start with step 1, free <Icon name="arrow" className="h-4 w-4" /></Link>
          </div>
          <ol className="grid gap-4 sm:grid-cols-2">
            {PROCESS.map((p, i) => (
              <Reveal key={p.n} delay={i * 0.06}>
                <li className="card h-full p-6">
                  <span className="font-mono text-sm text-champagne">{p.n}</span>
                  <h3 className="mt-3 font-display text-lg font-semibold text-white">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-silver-400">{p.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* SOCIAL PROOF — real testimonials only; credentials always */}
      <section className="wrap section">
        {TESTIMONIALS.length > 0 && (
          <div className="mb-14">
            <SectionHeading center eyebrow="Client results" title="What our clients say" />
            <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {TESTIMONIALS.map((t) => (
                <figure key={t.name} className="card flex h-full flex-col p-6">
                  {t.result && <p className="font-display text-lg font-semibold text-champagne-300">{t.result}</p>}
                  <blockquote className="mt-3 flex-1 leading-relaxed text-silver">&ldquo;{t.quote}&rdquo;</blockquote>
                  <figcaption className="mt-5 text-sm"><b className="text-white">{t.name}</b><span className="block text-silver-400">{t.role}{t.company ? `, ${t.company}` : ""}</span></figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { big: `${SITE.stats[0].value}`, label: "years delivering AI services" },
            { big: `${SITE.stats[1].value}`, label: "international clients on monthly services" },
            { big: `${SITE.stats[2].value}`, label: "automation systems delivered" },
          ].map((s) => (
            <div key={s.label} className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6 text-center">
              <p className="font-display text-4xl font-semibold text-white">{s.big}</p>
              <p className="mt-1 text-sm text-silver-400">{s.label}</p>
            </div>
          ))}
        </div>
        <p className="mt-5 text-center text-xs text-silver-600">{SITE.name} is a trade name of {SITE.legal.name}, SECP Reg. No. {SITE.legal.secpNo}.</p>
      </section>

      {/* OBJECTIONS — price, value and risk questions answered head-on */}
      <section className="wrap section" id="faq">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading eyebrow="Before you decide" title="The questions everyone asks about price and risk" intro="Still unsure? Ask on WhatsApp and you'll get a straight answer from the people who build it." />
            <a href={SITE.whatsappLink} target="_blank" rel="noopener noreferrer" className="btn-ghost mt-8"><Icon name="whatsapp" className="h-4 w-4 text-emerald-300" /> Ask on WhatsApp</a>
          </div>
          <Faq items={FAQS} />
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="wrap section">
        <div className="relative overflow-hidden rounded-3xl border border-cyan/20 bg-gradient-to-br from-electric/25 via-night-800 to-night-900 p-8 sm:p-14">
          <NeuralBg density={24} className="opacity-60" />
          <div className="relative grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <span className="badge-premium">Free custom demo · no obligation</span>
              <h2 className="h-display mt-5 text-display-md">See your AI Front Desk handle your enquiries before you spend a cent.</h2>
              <p className="mt-4 max-w-xl text-silver">Tell us how customers contact you today. We'll show you how the front desk would handle it, recommend a plan and send a fixed quote.</p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <Link href={PRIMARY_CTA.href} className="btn-primary btn-lg">{PRIMARY_CTA.label} <Icon name="arrow" className="h-4 w-4" /></Link>
              <a href={SITE.whatsappLink} target="_blank" rel="noopener noreferrer" className="btn-ghost btn-lg"><Icon name="whatsapp" className="h-4 w-4 text-emerald-300" /> WhatsApp us</a>
            </div>
          </div>
        </div>
      </section>

      <MobileCtaBar />
    </>
  );
}

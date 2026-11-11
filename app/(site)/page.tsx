import type { Metadata } from "next";
import Link from "next/link";
import { NeuralBg } from "@/components/NeuralBg";
import { SystemViz } from "@/components/SystemViz";
import { StatCounter } from "@/components/StatCounter";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { DemoCard } from "@/components/DemoCard";
import { Icon } from "@/components/Icon";
import { LeakCalculator } from "@/components/home/LeakCalculator";
import { MobileCtaBar } from "@/components/home/MobileCtaBar";
import { SITE, PRIMARY_CTA, TESTIMONIALS } from "@/lib/site";
import { getDemos } from "@/lib/data";

export const revalidate = 300;

// Homepage copy follows one path: pain → cost → solution → proof → comparison → trust → objections → action.
// Rule (same as the rest of the site): only real facts. No invented clients, reviews, results or scarcity.

export const metadata: Metadata = {
  title: { absolute: `AI Receptionist & Business Automation Agency · ${SITE.name}` },
  description:
    "Done-for-you AI agents that answer calls, reply on WhatsApp and web chat, book appointments and follow up on every lead, connected to your calendar and CRM. Get a free custom demo.",
  alternates: { canonical: "/" },
};

const PAINS = [
  { icon: "phone", title: "Calls ring out after hours", text: "Evenings, weekends and busy lines go to voicemail, and most callers don't leave one. They call the next business on the list." },
  { icon: "chat", title: "Replies take hours, not seconds", text: "By the time someone gets back to the WhatsApp message or form, the customer has already booked with whoever answered first." },
  { icon: "inbox", title: "Your team answers the same questions all day", text: "Prices, hours, availability, directions. Skilled people spend their time copy-pasting instead of serving customers." },
  { icon: "funnel", title: "Follow-ups slip through the cracks", text: "Leads live in five inboxes and a spreadsheet. Nobody is sure who replied, who booked and who went cold." },
];

const OUTCOMES = [
  { icon: "bolt", title: "Answer every enquiry instantly", text: "AI voice receptionist, WhatsApp, website chat and social comments, all answered in seconds, 24/7, from information you approve.", href: "/demos/skyline-voice-receptionist", link: "Hear the voice agent" },
  { icon: "calendar", title: "Qualify and book automatically", text: "Asks the right questions, checks real free slots in your calendar and confirms the appointment. Urgent cases go straight to your team.", href: "/demos/clinic-ai-receptionist", link: "Try the booking flow" },
  { icon: "target", title: "Follow up until they reply", text: "Every lead lands in your CRM with a summary, then gets polite, timed follow-ups and reminders that cut no-shows.", href: "/demos/lead-crm-automation", link: "See the CRM automation" },
  { icon: "chart", title: "See everything in one place", text: "Leads, bookings and conversations in a dashboard with a daily report. Error alerts mean nothing fails silently.", href: "/demos/analytics-dashboard", link: "Open the dashboard demo" },
];

const INDUSTRY_LINKS = [
  { icon: "plus", label: "Dental & medical clinics", text: "AI receptionist that books, reschedules and reminds patients.", href: "/solutions/ai-receptionist-dental-clinic" },
  { icon: "globe", label: "Real estate agencies", text: "Voice and WhatsApp agents that qualify buyers and book viewings.", href: "/solutions/ai-voice-receptionist-real-estate" },
  { icon: "settings", label: "HVAC & home services", text: "Never miss an emergency call. Routine jobs booked straight in.", href: "/solutions/ai-answering-service-hvac" },
  { icon: "spark", label: "Med spas & aesthetics", text: "Answers treatment questions and fills consultation slots.", href: "/solutions/med-spa-appointment-booking-ai" },
  { icon: "cart", label: "Restaurants & cafés", text: "Takes orders on WhatsApp and sends them to the kitchen.", href: "/solutions/restaurant-ai-ordering-chatbot" },
  { icon: "share", label: "Brands running ads", text: "Every 'price?' comment gets a reply and a DM in seconds.", href: "/solutions/facebook-comment-auto-reply" },
];

// Comparison: claims about us must stay true to how we actually work (see /terms and the process below).
const COMPARE = {
  cols: ["Hire another receptionist", "DIY chatbot tools", SITE.shortName + " (done for you)"],
  rows: [
    ["Available", "Office hours, minus breaks and leave", "24/7, if you set it up well", "24/7, every channel"],
    ["Who builds it", "You hire, train and manage", "You, in your spare time", "We do, end to end"],
    ["Phone, WhatsApp, web & social", "Phone and inbox, one at a time", "Usually chat only", "All in one system"],
    ["Books into your real calendar", "Yes, manually", "Often needs extra plugins", "Yes, connected"],
    ["Updates your CRM and follows up", "When they remember", "Limited", "Automatically, every lead"],
    ["Handles unknown questions", "Yes", "Often guesses", "Hands over to your team"],
    ["Cost", "Monthly salary + training", "Low fee + your time", "Fixed quote agreed upfront"],
  ],
};

const TRUST = [
  { icon: "shield", title: "Registered company", text: `${SITE.name} is a trade name of ${SITE.legal.name}, SECP Reg. No. ${SITE.legal.secpNo}.` },
  { icon: "check", title: "Fixed price, approved first", text: "You get a written scope, timeline and fixed quote. No work starts until you approve it." },
  { icon: "lock", title: "Never invents answers", text: "Agents answer only from information you approve, and hand anything uncertain to a human." },
  { icon: "bolt", title: "Monitored after launch", text: "Error alerts, retries and logs on every workflow, plus ongoing support and improvements." },
  { icon: "code", title: "You keep what we build", text: "Clean documentation and handover notes, so your system is never a black box." },
  { icon: "user", title: "Direct access, no middlemen", text: `You talk directly with the people building your system, led by founder ${SITE.founder}. No account-manager relay.` },
];

const TOOLS = ["n8n", "WhatsApp Business Platform", "Google Gemini", "Supabase", "Google Calendar", "Google Sheets", "HubSpot", "Airtable"];

const PROCESS = [
  { n: "01", title: "Free custom demo", text: "Tell us about your business and the work you want off your plate. We show you how it would work for you." },
  { n: "02", title: "Fixed quote", text: "A clear scope, timeline and fixed price in writing. You approve before any work starts." },
  { n: "03", title: "Build & test together", text: "We build in stages and test with real scenarios. You try it before customers ever do." },
  { n: "04", title: "Launch & improve", text: "Go live with monitoring and error alerts. We review conversations and keep improving answers." },
];

const FAQS: { q: string; a: string; privacy?: boolean }[] = [
  { q: "Will an AI agent sound robotic or annoy my customers?", a: "No. Agents use natural voices and conversational language in your brand's tone, and they are set up to keep answers short and helpful. You test every flow before it goes live, and you can listen to our voice demos right now to judge for yourself." },
  { q: "What if it gives a customer a wrong answer?", a: "Agents answer only from information you approve, such as your services, hours, policies and the prices you choose to publish. When a question is outside that, the agent takes the customer's details and hands over to your team with the full conversation instead of guessing." },
  { q: "I'm not technical. How much work is this for me?", a: "Very little. We collect your information in writing, build and connect everything, and test it with you. Your part is answering our questions and approving the result." },
  { q: "How much does it cost?", a: "It depends on the channels, integrations and volume, so we don't publish one price. After a short discovery you get a fixed quote in writing, and nothing starts until you approve it." },
  { q: "How long until it's live?", a: "The timeline is part of your written quote and depends on scope. We build in stages and share progress demos, so you see working pieces early rather than waiting for one big reveal." },
  { q: "Does it work with my calendar, CRM and current tools?", a: "Usually, yes. We connect to common calendars, CRMs, Google Sheets, Airtable, Supabase, WhatsApp and email, and build custom integrations with n8n when needed. Tell us your tools in the demo request and we'll confirm." },
  { q: "You're based in Pakistan. Will time zones be a problem?", a: `We work async-first with written updates and recorded demos, which is how we already serve ${SITE.stats[1].value} international clients on monthly services. And once launched, your AI agents work in your time zone, around the clock.` },
  { q: "What about my customers' data?", a: "We build security-conscious systems with access controls, collect only what the workflow needs, and keep your data in your own accounts where possible.", privacy: true },
  { q: "What happens after launch?", a: "We monitor your workflows with error alerts, review early conversations to close gaps, and offer ongoing monthly support so the system keeps improving as your business changes." },
];

export default async function Home() {
  const demos = await getDemos();
  const featured = demos.filter((d) => d.featured).slice(0, 3);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      name: SITE.name,
      legalName: SITE.legal.name,
      url: SITE.url,
      email: SITE.email,
      telephone: SITE.whatsapp,
      description: metadata.description,
      founder: { "@type": "Person", name: SITE.founder },
      address: { "@type": "PostalAddress", streetAddress: SITE.legal.address, addressCountry: "PK" },
      areaServed: "Worldwide",
      knowsAbout: ["AI automation", "AI voice receptionist", "WhatsApp chatbot", "n8n workflow automation", "CRM automation"],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* 1 · HERO — outcome promise, one primary action, risk removed */}
      <section className="relative -mt-[72px] overflow-hidden pt-[72px]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_70%_20%,rgba(43,143,255,.22),transparent_60%),radial-gradient(ellipse_60%_50%_at_10%_80%,rgba(61,216,255,.10),transparent_60%)]" />
        <div className="grid-bg absolute inset-0" />
        <NeuralBg />
        <div className="wrap relative grid items-center gap-10 pb-20 pt-10 lg:grid-cols-[1.05fr_1fr] lg:pb-28 lg:pt-16">
          <div>
            <Reveal>
              <p className="eyebrow">AI receptionists & automation for service businesses</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h1 className="h-display mt-5 text-[40px] leading-[1.04] sm:text-6xl lg:text-[64px]">
                Answer every lead in seconds.{" "}
                <span className="text-gradient">Book more customers</span> while you sleep.
              </h1>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-silver">
                We build AI agents that pick up your calls, reply on WhatsApp and your website, book appointments and follow up on
                every enquiry, connected to your calendar and CRM. Done for you, from first call to launch.
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href={PRIMARY_CTA.href} className="btn-primary !px-6 !py-3.5 text-[15px]">{PRIMARY_CTA.label} <Icon name="arrow" className="h-4 w-4" /></Link>
                <Link href="/demos" className="btn-ghost !px-6 !py-3.5 text-[15px]"><Icon name="play" className="h-4 w-4 text-cyan" /> Try a live demo</Link>
              </div>
              <p className="mt-3 text-sm text-silver-400">Free and no obligation. We usually reply within one business day.</p>
            </Reveal>
            <Reveal delay={0.24}>
              <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-silver-400">
                {[["globe", `${SITE.stats[1].value} international clients on monthly plans`], ["check", `${SITE.stats[2].value} automation systems delivered`], ["user", "Human handoff built in"]].map(([i, t]) => (
                  <li key={t} className="flex items-center gap-2"><Icon name={i} className="h-4 w-4 text-cyan" />{t}</li>
                ))}
              </ul>
            </Reveal>
          </div>
          <Reveal delay={0.1}><SystemViz /></Reveal>
        </div>
      </section>

      {/* 2 · PROOF STRIP — real, owner-confirmed numbers */}
      <section className="wrap relative -mt-6" aria-label="Company milestones">
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {SITE.stats.map((s) => <StatCounter key={s.label} {...s} />)}
        </div>
      </section>

      {/* 3 · PROBLEM — name the pain in the visitor's own words */}
      <section className="wrap mt-28">
        <SectionHeading center eyebrow="Sound familiar?" title={<>You're not short of leads. <span className="text-gradient">You're losing them.</span></>} intro="Most service businesses don't need more enquiries. They need to stop letting the ones they already get slip away." />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PAINS.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.06}>
              <div className="card h-full p-6">
                <span className="grid h-11 w-11 place-items-center rounded-xl border border-rose-300/20 bg-rose-400/10 text-rose-300"><Icon name={p.icon} /></span>
                <h3 className="mt-5 font-display text-lg font-semibold text-white">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-silver-400">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 4 · COST OF INACTION — the visitor quantifies their own problem */}
      <section className="wrap mt-28" id="calculator">
        <SectionHeading eyebrow="Do the maths" title="What are missed and slow replies costing you?" intro="Move the sliders to match your business. It takes ten seconds and the number is usually bigger than people expect." />
        <Reveal className="mt-10"><LeakCalculator /></Reveal>
      </section>

      {/* 5 · SOLUTION — outcomes first, technology second */}
      <section className="relative mt-28 overflow-hidden border-y border-white/[0.06] bg-night-900/60 py-24">
        <div className="grid-bg absolute inset-0 opacity-50" />
        <div className="wrap relative">
          <SectionHeading center eyebrow="The fix" title={<>An AI front desk that <span className="text-gradient">never clocks out</span></>} intro="One connected system that answers, books, follows up and reports, so your team only handles the conversations that need a human." />
          <div className="mt-14 grid gap-4 md:grid-cols-2">
            {OUTCOMES.map((o, i) => (
              <Reveal key={o.title} delay={i * 0.06}>
                <Link href={o.href} className="card group flex h-full gap-5 p-6 transition hover:border-cyan/30 sm:p-7">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-cyan/30 bg-night-950 text-cyan shadow-glow"><Icon name={o.icon} className="h-6 w-6" /></span>
                  <span>
                    <span className="block font-display text-xl font-semibold text-white">{o.title}</span>
                    <span className="mt-2 block text-sm leading-relaxed text-silver-400">{o.text}</span>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-cyan">{o.link} <Icon name="arrow" className="h-4 w-4 transition group-hover:translate-x-1" /></span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6 · PROOF BY DEMO — let them experience it */}
      <section className="wrap mt-28">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading eyebrow="Don't imagine it" title="Try the real thing in under a minute" intro="Interactive demos of systems we build: call the voice receptionist, chat with the WhatsApp agent, watch a lead flow into the CRM. Every demo uses synthetic sample data." />
          <Link href="/demos" className="btn-ghost shrink-0">All {demos.length} demos <Icon name="arrow" className="h-4 w-4" /></Link>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((d, i) => <Reveal key={d.slug} delay={i * 0.05}><DemoCard demo={d} /></Reveal>)}
        </div>
      </section>

      {/* 7 · INDUSTRIES — self-identification, routes to SEO landing pages */}
      <section className="wrap mt-28">
        <SectionHeading eyebrow="Built for your industry" title="Businesses that talk to customers all day" intro="Pick your industry to see the exact problems we solve, how the system works and what it connects to." />
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRY_LINKS.map((ind, i) => (
            <Reveal key={ind.href} delay={i * 0.04}>
              <Link href={ind.href} className="group flex h-full items-start gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-5 transition hover:border-cyan/30 hover:bg-white/[0.04]">
                <Icon name={ind.icon} className="mt-0.5 h-5 w-5 shrink-0 text-electric-400" />
                <span className="flex-1">
                  <span className="block font-semibold text-white">{ind.label}</span>
                  <span className="mt-1 block text-sm text-silver-400">{ind.text}</span>
                </span>
                <Icon name="arrow" className="mt-0.5 h-4 w-4 shrink-0 text-silver-600 transition group-hover:translate-x-1 group-hover:text-cyan" />
              </Link>
            </Reveal>
          ))}
        </div>
        <p className="mt-5 text-sm text-silver-400">Different industry? <Link href="/solutions" className="font-semibold text-cyan hover:underline">See all solutions</Link> or <Link href={PRIMARY_CTA.href} className="font-semibold text-cyan hover:underline">tell us what you need</Link>.</p>
      </section>

      {/* 8 · COMPARISON — frame the decision against the real alternatives */}
      <section className="wrap mt-28">
        <SectionHeading center eyebrow="Compare your options" title="Why not just hire someone, or build a chatbot yourself?" />
        <Reveal className="mt-12">
          <div className="overflow-x-auto rounded-2xl border border-white/[0.07]">
            <table className="w-full min-w-[720px] border-collapse text-left text-sm">
              <caption className="sr-only">Comparison of a receptionist, DIY chatbot tools and {SITE.name}</caption>
              <thead>
                <tr className="bg-white/[0.03]">
                  <th scope="col" className="p-4 font-medium text-silver-600"><span className="sr-only">Feature</span></th>
                  {COMPARE.cols.map((c, i) => (
                    <th key={c} scope="col" className={`p-4 font-display text-base font-semibold ${i === 2 ? "bg-electric/15 text-white" : "text-silver"}`}>{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARE.rows.map(([label, ...cells]) => (
                  <tr key={label} className="border-t border-white/[0.06]">
                    <th scope="row" className="p-4 font-medium text-white">{label}</th>
                    {cells.map((c, i) => (
                      <td key={i} className={`p-4 ${i === 2 ? "bg-electric/[0.08] font-semibold text-white" : "text-silver-400"}`}>
                        {i === 2 && <Icon name="check" className="mr-1.5 inline h-4 w-4 text-cyan" />}{c}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </section>

      {/* 9 · SOCIAL PROOF & CREDIBILITY — testimonials render only when real ones exist */}
      <section className="wrap mt-28">
        {TESTIMONIALS.length > 0 && (
          <div className="mb-16">
            <SectionHeading center eyebrow="Client results" title="What our clients say" />
            <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {TESTIMONIALS.map((t, i) => (
                <Reveal key={t.name} delay={i * 0.05}>
                  <figure className="card flex h-full flex-col p-6">
                    {t.result && <p className="font-display text-lg font-semibold text-cyan">{t.result}</p>}
                    <blockquote className="mt-3 flex-1 leading-relaxed text-silver">&ldquo;{t.quote}&rdquo;</blockquote>
                    <figcaption className="mt-5 text-sm"><b className="text-white">{t.name}</b><span className="block text-silver-400">{t.role}{t.company ? `, ${t.company}` : ""}</span></figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        )}
        <SectionHeading center eyebrow="Why businesses trust us" title="Low risk, by design" intro="Handing customer conversations to AI is a big decision. Here is how we make it a safe one." />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TRUST.map((t, i) => (
            <Reveal key={t.title} delay={i * 0.05}>
              <div className="card h-full p-6">
                <Icon name={t.icon} className="h-6 w-6 text-cyan" />
                <h3 className="mt-4 font-display text-lg font-semibold text-white">{t.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-silver-400">{t.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-10 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-silver-600">Built on tools you can trust</p>
          <ul className="mx-auto mt-4 flex max-w-3xl flex-wrap justify-center gap-2">
            {TOOLS.map((t) => <li key={t} className="chip !px-3.5 !py-1.5 !text-xs">{t}</li>)}
          </ul>
        </div>
      </section>

      {/* 10 · PROCESS — make the next step feel small and safe */}
      <section className="wrap mt-28">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHeading eyebrow="How we work" title="From free demo to live system, without surprises" intro="You always know what is being built, what it costs and when it goes live. We work async-first, with written updates and recorded demos." />
            <Link href={PRIMARY_CTA.href} className="btn-primary mt-8 !px-6 !py-3.5">Start with step 1, free <Icon name="arrow" className="h-4 w-4" /></Link>
          </div>
          <ol className="grid gap-4 sm:grid-cols-2">
            {PROCESS.map((p, i) => (
              <Reveal key={p.n} delay={i * 0.06}>
                <li className="card h-full p-6">
                  <span className="font-display text-3xl font-semibold text-transparent [-webkit-text-stroke:1px_rgba(61,216,255,.6)]">{p.n}</span>
                  <h3 className="mt-3 font-display text-lg font-semibold text-white">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-silver-400">{p.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* 11 · FAQ — answer objections before they become reasons to leave */}
      <section className="wrap mt-28" id="faq">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading eyebrow="Questions" title="Straight answers before you decide" intro="Can't find yours? Ask Nova, our AI assistant in the corner, or message us on WhatsApp." />
            <a href={SITE.whatsappLink} target="_blank" rel="noopener noreferrer" className="btn-ghost mt-8"><Icon name="whatsapp" className="h-4 w-4 text-emerald-300" /> Ask on WhatsApp</a>
          </div>
          <div className="space-y-3">
            {FAQS.map((f) => (
              <details key={f.q} className="group card p-0 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-semibold text-white">
                  {f.q}
                  <span aria-hidden="true" className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-white/10 text-cyan transition group-open:rotate-45">+</span>
                </summary>
                <p className="px-5 pb-5 text-sm leading-relaxed text-silver-400">
                  {f.a}{f.privacy && <> <Link href="/privacy" className="text-cyan hover:underline">Read the privacy policy</Link>.</>}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 12 · FINAL CTA — restate the stakes, repeat the offer, remove the risk */}
      <section className="wrap mt-28">
        <div className="relative overflow-hidden rounded-3xl border border-cyan/20 bg-gradient-to-br from-electric/25 via-night-800 to-night-900 p-8 sm:p-14">
          <NeuralBg density={24} className="opacity-60" />
          <div className="relative grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <h2 className="h-display text-3xl sm:text-[42px] sm:leading-[1.1]">Every unanswered message is a customer choosing someone else.</h2>
              <p className="mt-4 max-w-xl text-silver">Tell us about your business. We'll show you a demo of how an AI front desk would work for you, plus a fixed quote. No obligation, no pressure.</p>
              <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-silver">
                {["Free custom demo", "Fixed price before work starts", "A reply, usually within one business day"].map((t) => (
                  <li key={t} className="flex items-center gap-2"><Icon name="check" className="h-4 w-4 text-cyan" />{t}</li>
                ))}
              </ul>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <Link href={PRIMARY_CTA.href} className="btn-primary !px-6 !py-3.5">{PRIMARY_CTA.label} <Icon name="arrow" className="h-4 w-4" /></Link>
              <a href={SITE.whatsappLink} target="_blank" rel="noopener noreferrer" className="btn-ghost !px-6 !py-3.5"><Icon name="whatsapp" className="h-4 w-4 text-emerald-300" /> WhatsApp us</a>
            </div>
          </div>
        </div>
      </section>

      <MobileCtaBar />
    </>
  );
}

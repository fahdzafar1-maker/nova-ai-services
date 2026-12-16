import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { StatCounter } from "@/components/StatCounter";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { Icon } from "@/components/Icon";
import { SITE, PRIMARY_CTA } from "@/lib/site";
import { CASE_STUDIES, CREDENTIALS } from "@/lib/portfolio";
import { DEFAULT_DEMOS } from "@/lib/catalog";
import { POSTS } from "@/lib/posts";

// About = the customer's transformation first, then who we are. Only real facts (lib/site.ts, lib/portfolio.ts).
// The founder note is written in Fahd's voice: he must approve every line before publishing.

export const metadata: Metadata = {
  title: "About Us: Founder-Led AI Automation",
  description: `${SITE.name} helps service businesses answer every enquiry, book more customers and get their evenings back with done-for-you AI receptionists and automation. Founder-led, registered in Pakistan, serving clients worldwide.`,
  alternates: { canonical: "/about" },
};

const STORY = [
  {
    stage: "Before",
    title: "The owner is the bottleneck",
    text: "The phone rings during a job. WhatsApp fills up overnight. Leads sit in three inboxes and a spreadsheet. The owner answers messages at 11pm because nobody else will, and still loses customers to whoever replied first.",
  },
  {
    stage: "Turning point",
    title: "A front desk that never clocks out",
    text: "We map how enquiries really arrive, then build an AI receptionist that answers every call and message from the owner's own information, books into the real calendar, logs everything in the CRM and hands the tricky conversations to a person.",
  },
  {
    stage: "After",
    title: "Evenings back, pipeline visible",
    text: "Customers get an answer in seconds, day or night. The team starts the morning with a summary instead of a backlog. The owner stops being the switchboard and gets back to running the business.",
  },
];

const VALUES = [
  { icon: "shield", title: "Honest by default", text: "Our AI answers only from information you approve and never invents prices or promises. Our website follows the same rule: no invented reviews, results or scarcity." },
  { icon: "user", title: "Human where it matters", text: "Automation handles the routine. Complaints, medical, legal and money questions go to a person, with the full conversation attached." },
  { icon: "bolt", title: "Built to keep working", text: "Error handling, retries, monitoring and alerts on every workflow. If something breaks, you hear about it before your customers do." },
  { icon: "check", title: "Clear before we start", text: "A written scope, timeline and fixed quote. You approve it before any work begins, and you test the system before your customers ever see it." },
  { icon: "chart", title: "Measured, not guessed", text: "Response times, leads, bookings and failures are tracked, so you can see the system working instead of taking our word for it." },
];

const DIFFERENT = [
  { title: "Demo before you decide", text: `We show you how it would work for your business first. ${DEFAULT_DEMOS.length} live demos are on this site right now.` },
  { title: "Done for you, not DIY", text: "No software to learn and no prompts to write. We design, build, connect, test and maintain it." },
  { title: "Founder-led", text: `You talk directly with the people building your system, led by ${SITE.founder}. No account-manager relay.` },
  { title: "Async-first, worldwide", text: `Written plans, recorded demos and clear updates. It's how we already serve ${SITE.stats[1].value} international clients across time zones.` },
];

const EXPERTISE = ["AI voice receptionists", "WhatsApp Business API agents", "Website & social chat", "n8n workflow automation", "CRM & calendar integration", "Lead generation pipelines", "Next.js websites & admin apps", "Supabase & secure data"];

const STEPS = [
  ["Understand", "How your business takes enquiries today, and where time and customers slip away."],
  ["Design", "A written plan: channels, data, automations and when a human steps in."],
  ["Build in stages", "Small working pieces you can test, instead of one big reveal."],
  ["Harden", "Edge cases, error paths, logging and security checks before launch."],
  ["Support", "Monitoring, fixes and improvements as your business grows."],
];

export default function AboutPage() {
  const hasCredentials = CREDENTIALS.awards.length + CREDENTIALS.certifications.length + CREDENTIALS.media.length > 0;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    url: `${SITE.url.replace(/\/$/, "")}/about`,
    mainEntity: {
      "@type": "Organization",
      name: SITE.name,
      legalName: SITE.legal.name,
      url: SITE.url,
      email: SITE.email,
      telephone: SITE.whatsapp,
      founder: { "@type": "Person", name: SITE.founder, jobTitle: "Founder" },
      address: { "@type": "PostalAddress", streetAddress: SITE.legal.address, addressCountry: "PK" },
      areaServed: "Worldwide",
      knowsAbout: EXPERTISE,
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* HERO — open with the customer, not the company */}
      <PageHero eyebrow="About us" title={<>We build for the owner who's still <span className="text-gradient">answering messages at 11pm</span></>}
        intro={`${SITE.name} gives service businesses a front desk that never clocks out: AI that answers every call and message, books the customer and follows up, so the people who run the business can get back to running it.`}>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href={PRIMARY_CTA.href} className="btn-primary btn-lg">{PRIMARY_CTA.label} <Icon name="arrow" className="h-4 w-4" /></Link>
          <Link href="/work" className="btn-ghost btn-lg">See our work</Link>
        </div>
      </PageHero>

      {/* TRANSFORMATION — the story we exist to tell */}
      <section className="wrap" aria-labelledby="story">
        <p className="kicker" id="story">The story we see again and again</p>
        <ol className="mt-6 grid gap-4 lg:grid-cols-3">
          {STORY.map((s, i) => (
            <Reveal as="li" key={s.stage} delay={i * 0.08} className={`card relative p-7 ${i === 2 ? "border-champagne/30" : ""}`}>
              <p className={`font-mono text-xs uppercase tracking-[0.22em] ${i === 0 ? "text-rose-300" : i === 2 ? "text-champagne" : "text-electric-300"}`}>{String(i + 1).padStart(2, "0")} · {s.stage}</p>
              <h2 className="mt-4 font-display text-xl font-semibold text-white">{s.title}</h2>
              <p className="mt-3 leading-relaxed text-silver-400">{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* MISSION */}
      <section className="wrap section">
        <div className="mx-auto max-w-4xl text-center">
          <p className="eyebrow justify-center">Our mission</p>
          <p className="h-display mt-6 text-display-md">
            No customer who reaches out to a small business should <span className="text-gradient">go unanswered.</span>
          </p>
          <p className="lede mx-auto mt-6 max-w-2xl">
            Most businesses don't lose customers because of their product. They lose them because a message waited, a call rang out or a
            follow-up never happened. We fix that with reliable automation, without losing the human touch where it counts.
          </p>
        </div>
      </section>

      {/* FOUNDER NOTE — personality, in the founder's voice */}
      <section className="wrap section">
        <div className="panel grid gap-10 p-8 sm:p-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="eyebrow">A note from the founder</p>
            <h2 className="h-display mt-4 text-3xl leading-tight sm:text-4xl">Why we build it <span className="text-gradient">this way</span></h2>
            <div className="mt-8 flex items-center gap-4">
              <span className="grid h-14 w-14 place-items-center rounded-full border border-champagne/40 bg-champagne/[0.06] font-display text-lg font-semibold text-champagne-300" aria-hidden="true">
                {SITE.founder.split(" ").map((n) => n[0]).join("")}
              </span>
              <div>
                <p className="font-semibold text-white">{SITE.founder}</p>
                <p className="text-sm text-silver-400">Founder, {SITE.name}</p>
              </div>
            </div>
          </div>
          <div className="space-y-4 text-lg leading-relaxed text-silver">
            <p>Every business I talk to has the same quiet problem. They're good at what they do, they're paying for marketing, and enquiries still slip through because nobody can answer everything, all the time.</p>
            <p>I don't think the answer is a chatbot that guesses. It's a system built around how your business actually works, one that answers only what it knows, books real appointments, and hands over to your team the moment a conversation needs a human.</p>
            <p>That's why we show you a demo before you commit, put the price in writing before we start, and keep improving the system after launch. If it isn't making your days easier, it isn't finished.</p>
            <p className="font-serif text-2xl italic text-white">— {SITE.founder.split(" ")[0]}</p>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="wrap section">
        <SectionHeading eyebrow="What we stand for" title="Five values behind every build" intro="These aren't slogans. Each one shows up in how the systems behave and in how we work with you." />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {VALUES.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.05}>
              <div className="card h-full p-6">
                <span className="grid h-11 w-11 place-items-center rounded-xl border border-champagne/25 bg-champagne/[0.06] text-champagne"><Icon name={v.icon} className="h-5 w-5" strokeWidth={1.5} /></span>
                <h3 className="mt-4 font-display text-lg font-semibold text-white">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-silver-400">{v.text}</p>
              </div>
            </Reveal>
          ))}
          <Link href="/work" className="card group flex flex-col justify-between p-6">
            <p className="kicker">See the values in practice</p>
            <p className="mt-3 font-display text-lg font-semibold text-white">Read how we approached {CASE_STUDIES.length} real builds, step by step.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-electric-300 transition group-hover:text-white">Case studies <Icon name="arrow" className="h-4 w-4 transition duration-250 ease-spring group-hover:translate-x-1" /></span>
          </Link>
        </div>
      </section>

      {/* UNIQUE APPROACH + EXPERTISE */}
      <section className="section relative overflow-hidden border-y border-white/[0.06] bg-night-900/60 py-24">
        <div className="grid-bg absolute inset-0 opacity-50" />
        <div className="wrap relative grid gap-14 lg:grid-cols-[1fr_1fr]">
          <div>
            <SectionHeading eyebrow="What makes us different" title={<>A small studio, <span className="text-gradient">on purpose</span></>} />
            <dl className="mt-10 space-y-6">
              {DIFFERENT.map((d) => (
                <div key={d.title}>
                  <dt className="flex items-center gap-3 font-semibold text-white"><Icon name="check" className="h-5 w-5 shrink-0 text-champagne" />{d.title}</dt>
                  <dd className="mt-1 pl-8 text-silver-400">{d.text}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <SectionHeading eyebrow="Expertise" title="What we're best at" />
            <ul className="mt-10 flex flex-wrap gap-2">
              {EXPERTISE.map((e) => <li key={e} className="chip !px-3.5 !py-2 !text-sm">{e}</li>)}
            </ul>
            <div className="mt-10 grid grid-cols-2 gap-3">
              <Link href="/demos" className="card group p-5"><p className="font-display text-3xl font-semibold text-white">{DEFAULT_DEMOS.length}</p><p className="mt-1 text-sm text-silver-400">live demos to try <Icon name="arrow" className="inline h-3.5 w-3.5 transition group-hover:translate-x-1" /></p></Link>
              <Link href="/blog" className="card group p-5"><p className="font-display text-3xl font-semibold text-white">{POSTS.length}</p><p className="mt-1 text-sm text-silver-400">sourced guides published <Icon name="arrow" className="inline h-3.5 w-3.5 transition group-hover:translate-x-1" /></p></Link>
            </div>
          </div>
        </div>
      </section>

      {/* ACHIEVEMENTS — real numbers + verifiable registration */}
      <section className="wrap section" aria-labelledby="track-record">
        <SectionHeading eyebrow="Track record" title="The numbers so far" />
        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4" id="track-record">
          {SITE.stats.map((s) => <StatCounter key={s.label} {...s} />)}
        </div>
        {hasCredentials && (
          <ul className="mt-6 flex flex-wrap gap-2">
            {[...CREDENTIALS.certifications, ...CREDENTIALS.awards].map((c) => <li key={c.title} className="badge-premium">{c.title} · {c.issuer}</li>)}
          </ul>
        )}
        <div className="mt-6 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5 text-sm leading-relaxed text-silver-400">
          <b className="text-white">A registered company you can verify.</b> {SITE.name} is a trade name of {SITE.legal.name}, registered with the Securities and Exchange
          Commission of Pakistan (LLP Reg. No. {SITE.legal.secpNo}) and the Federal Board of Revenue (NTN {SITE.legal.ntn}). Registered address: {SITE.legal.address}.
        </div>
      </section>

      {/* HOW WE WORK */}
      <section className="wrap section">
        <SectionHeading eyebrow="How we work" title="From first message to long-term support" />
        <ol className="mt-10 grid gap-3 md:grid-cols-5">
          {STEPS.map(([t, d], i) => (
            <li key={t} className="card p-5">
              <span className="font-mono text-xs text-champagne">0{i + 1}</span>
              <h3 className="mt-2 font-display font-semibold text-white">{t}</h3>
              <p className="mt-1.5 text-sm text-silver-400">{d}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* CTA */}
      <section className="wrap section">
        <div className="relative overflow-hidden rounded-3xl border border-cyan/20 bg-gradient-to-br from-electric/25 via-night-800 to-night-900 p-8 sm:p-14">
          <div className="relative grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <span className="badge-premium">Free custom demo · no obligation</span>
              <h2 className="h-display mt-5 text-display-md">Tell us where enquiries slip through. We'll show you how we'd fix it.</h2>
              <p className="mt-4 max-w-xl text-silver">A short message is enough to start. You'll hear back from the people who would build your system, usually within one business day.</p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <Link href={PRIMARY_CTA.href} className="btn-primary btn-lg">{PRIMARY_CTA.label} <Icon name="arrow" className="h-4 w-4" /></Link>
              <a href={SITE.whatsappLink} target="_blank" rel="noopener noreferrer" className="btn-ghost btn-lg"><Icon name="whatsapp" className="h-4 w-4 text-emerald-300" /> WhatsApp us</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

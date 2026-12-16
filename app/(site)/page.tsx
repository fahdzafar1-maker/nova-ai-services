import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { StatCounter } from "@/components/StatCounter";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { Icon } from "@/components/Icon";
import { MobileCtaBar } from "@/components/home/MobileCtaBar";
import { ImageFrame, GlassTag } from "@/components/home/ImageFrame";
import { AgentShowcase } from "@/components/home/AgentShowcase";
import { Faq, faqJsonLd, type FaqItem } from "@/components/Faq";
import { SITE, PRIMARY_CTA } from "@/lib/site";
import { AGENTS, COMMAND_CENTER, SYSTEMS, ARCHITECTURE_STEPS, INDUSTRIES_SHOWCASE, SOFTWARE, SERVICES_LIST, CLIENTS, PROCESS_STEPS } from "@/lib/home";

// Homepage story: whole-business promise → one orchestrating brain → the AI workforce, department by department →
// how it connects → who it's for → the technology and services behind it → who we work with → how we work → action.
// Rule (same as the rest of the site): only real facts. No invented results, reviews or client screenshots.

export const metadata: Metadata = {
  title: { absolute: `${SITE.name} · AI Employees & Business Automation for Every Department` },
  description:
    "We design and deploy intelligent AI employees and automation systems for sales, support, reception, marketing, operations, HR and finance, connected to your CRM, phones, WhatsApp and calendars.",
  alternates: { canonical: "/" },
  openGraph: {
    title: `Your Entire Business. Powered by AI. · ${SITE.name}`,
    description: "Intelligent AI employees and automation systems that transform how businesses operate, communicate and grow.",
    url: SITE.url,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: `${SITE.name}: AI headquarters` }],
  },
};

const FAQS: FaqItem[] = [
  { q: "What is an AI employee?", a: "An AI agent set up to do a specific job in your business, such as answering calls, qualifying leads or processing invoices. It works from information and rules you approve, uses your existing tools and hands anything uncertain to a person." },
  { q: "Do we need to replace our current software?", a: "No. We connect to the CRM, ERP, phone system, inboxes, calendars and databases you already use. Where there is no ready-made connector, we build a secure API integration." },
  { q: "Can we start with one department?", a: "Yes, and most clients do. We usually start where the most time or revenue is lost, often reception, sales follow-up or customer support, and add departments once the first one is running well." },
  { q: "What if the AI gives a wrong answer?", a: "Agents answer only from approved information. When a question is outside that, they collect the details and hand over to your team with the full conversation instead of guessing. Every workflow is monitored with error alerts." },
  { q: "How is pricing structured?", a: "After a short discovery you receive a written scope, timeline and fixed quote. No work starts until you approve it, and ongoing monitoring and support is available monthly." },
  { q: "Where do you work, and with whom?", a: `${SITE.name} is a registered company in Pakistan serving clients worldwide, including in the USA, the UAE, Europe and Australia. We work async-first with written updates and recorded demos, and your AI systems run in your time zone, around the clock.` },
  { q: "What about our customers' data?", a: "We collect only what each workflow needs, use access controls, and keep your data in your own accounts wherever possible.", link: { href: "/privacy", label: "Read the privacy policy" } },
];

export default function Home() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      name: SITE.name,
      legalName: SITE.legal.name,
      url: SITE.url,
      email: SITE.email,
      telephone: SITE.whatsapp,
      image: `${SITE.url}/images/hero-ai-headquarters.webp`,
      description: metadata.description,
      founder: { "@type": "Person", name: SITE.founder },
      address: { "@type": "PostalAddress", streetAddress: SITE.legal.address, addressCountry: "PK" },
      areaServed: "Worldwide",
      knowsAbout: ["AI automation", "AI agents", "AI voice agents", "WhatsApp automation", "n8n workflow automation", "CRM integration", "ERP integration", "Business process automation"],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "AI automation services",
        itemListElement: SERVICES_LIST.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title, description: s.text } })),
      },
    },
    faqJsonLd(FAQS),
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* A · HERO — cinematic headquarters, whole-business promise */}
      <section className="relative -mt-[72px] flex min-h-[92svh] items-end overflow-hidden pt-[72px] lg:min-h-[100svh] lg:items-center" aria-labelledby="hero-title">
        <div className="absolute inset-0">
          <Image src="/images/hero-ai-headquarters.webp" alt="" fill priority sizes="100vw" className="ken-burns object-cover object-[60%_center]" />
          <div className="absolute inset-0 bg-gradient-to-r from-night-950 via-night-950/75 to-night-950/10" />
          <div className="absolute inset-0 bg-gradient-to-t from-night-950 via-transparent to-night-950/50" />
        </div>
        <div className="wrap relative pb-16 pt-24 lg:pb-24">
          <div className="max-w-3xl">
            <p className="eyebrow">Enterprise AI automation · serving businesses worldwide</p>
            <h1 id="hero-title" className="h-display mt-6 text-display-xl">
              Your Entire Business.<br /><span className="text-gradient">Powered by AI.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-silver sm:text-xl">
              We design and deploy intelligent AI employees and automation systems that transform how businesses operate, communicate and grow.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href={PRIMARY_CTA.href} className="btn-primary btn-lg">{PRIMARY_CTA.label} <Icon name="arrow" className="h-4 w-4" /></Link>
              <Link href="#solutions" className="btn-ghost btn-lg">Explore Our Solutions</Link>
            </div>
            <ul className="mt-10 flex flex-wrap gap-2" aria-label="Departments we automate">
              {AGENTS.map((a) => (
                <li key={a.id}><a href={`#agent-${a.id}`} className="chip !border-white/15 !bg-night-950/50 !px-3 !py-1.5 !text-xs backdrop-blur transition hover:!border-cyan/50 hover:text-white">{a.name.replace("AI ", "").replace(" & Administration Specialist", " & Admin")}</a></li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* PROOF STRIP — owner-confirmed numbers */}
      <section className="wrap relative z-10 -mt-4" aria-label="Company milestones">
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {SITE.stats.map((s) => <StatCounter key={s.label} {...s} />)}
        </div>
      </section>

      {/* B · AI INTELLIGENCE COMMAND CENTER */}
      <section id="solutions" className="wrap section scroll-mt-24">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
          <Reveal>
            <ImageFrame src="/images/command-center-hub.webp" alt="A central AI core linked to departmental workstations where AI agents handle sales, support, logistics and finance" sizes="(min-width: 1024px) 640px, 100vw" aspect="aspect-[4/3]">
              <GlassTag className="left-4 top-4">Central orchestration engine</GlassTag>
              <GlassTag className="bottom-4 right-4">{AGENTS.length} departments connected</GlassTag>
            </ImageFrame>
          </Reveal>
          <div>
            <SectionHeading eyebrow="AI intelligence command center" title={<>One intelligence. <span className="text-gradient">Every department.</span></>} intro="Instead of disconnected chatbots and scripts, we build one central AI system that coordinates every AI employee in your business, sharing context, following your rules and reporting back to you." />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {COMMAND_CENTER.map((c, i) => (
                <Reveal key={c.title} delay={i * 0.06}>
                  <div className="card h-full p-5">
                    <span className="icon-tile !h-10 !w-10"><Icon name={c.icon} className="h-5 w-5" strokeWidth={1.5} /></span>
                    <h3 className="mt-4 font-display text-base font-semibold text-white">{c.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-silver-400">{c.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* C · YOUR DIGITAL AI WORKFORCE */}
      <section id="workforce" className="section relative scroll-mt-24 border-y border-white/[0.06] bg-night-900/50 py-24 lg:py-32">
        <div className="grid-bg absolute inset-0 opacity-40" />
        <div className="wrap relative">
          <div className="grid items-end gap-10 lg:grid-cols-[1fr_1.1fr]">
            <SectionHeading eyebrow="Your digital AI workforce" title={<>Eight AI employees. <span className="text-gradient">Zero sick days.</span></>} intro="Each AI employee is trained for one department, works around the clock in your tools and hands over to your people when a human touch is needed." />
            <Reveal delay={0.08}>
              <ImageFrame src="/images/ai-workforce-team.webp" alt="A team of AI employees working together in a glass office overlooking a city at night" sizes="(min-width: 1024px) 680px, 100vw" aspect="aspect-[16/8]" position="center 40%" />
            </Reveal>
          </div>
          <nav aria-label="AI employees" className="mt-12 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none]">
            {AGENTS.map((a, i) => (
              <a key={a.id} href={`#agent-${a.id}`} className="card card-hover flex shrink-0 items-center gap-3 !rounded-xl px-4 py-3 text-sm font-medium text-silver hover:text-white">
                <span className="font-mono text-xs text-cyan">{String(i + 1).padStart(2, "0")}</span>{a.name}
              </a>
            ))}
          </nav>
          <AgentShowcase />
        </div>
      </section>

      {/* D · ENTERPRISE AUTOMATION ARCHITECTURE */}
      <section id="architecture" className="wrap section scroll-mt-24">
        <SectionHeading center eyebrow="Enterprise automation architecture" title={<>Everything you run, <span className="text-gradient">connected</span></>} intro="Your CRM, ERP, website, WhatsApp, email, phone system, calendars, payments, databases and external APIs all connect through one central orchestration engine, so information flows once and every system stays in sync." />
        <Reveal className="mt-12">
          <ImageFrame src="/images/automation-architecture.webp" alt="3D scene of a central AI engine linked by light paths to CRM, database, cloud, email, WhatsApp, phone, calendar, e-commerce and settings modules" sizes="(min-width: 1280px) 1216px, 100vw" aspect="aspect-[16/9] sm:aspect-[21/9]" fade="none">
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-night-950/90 via-transparent to-transparent" />
            <ul className="absolute inset-x-4 bottom-4 hidden flex-wrap justify-center gap-2 sm:flex" aria-label="Connected systems">
              {SYSTEMS.map((s) => <li key={s} className="glass-tag !py-1">{s}</li>)}
            </ul>
          </ImageFrame>
        </Reveal>
        <ul className="mt-4 flex flex-wrap justify-center gap-2 sm:hidden" aria-label="Connected systems">
          {SYSTEMS.map((s) => <li key={s} className="chip">{s}</li>)}
        </ul>
        <ol className="mt-10 grid gap-4 md:grid-cols-3">
          {ARCHITECTURE_STEPS.map((s, i) => (
            <Reveal as="li" key={s.n} delay={i * 0.06} className="card h-full p-6">
              <span className="font-mono text-sm text-cyan">{s.n}</span>
              <h3 className="mt-3 font-display text-xl font-semibold text-white">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-silver-400">{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* E · INDUSTRY SOLUTIONS */}
      <section id="industries" className="wrap section scroll-mt-24">
        <div className="grid items-end gap-10 lg:grid-cols-[1fr_1fr]">
          <SectionHeading eyebrow="Industry solutions" title={<>Built for the way <span className="text-gradient">your industry</span> works</>} intro="The same AI platform, configured for the conversations, schedules and systems of your sector." />
          <Reveal delay={0.08}>
            <ImageFrame src="/images/industry-solutions.webp" alt="An AI core connected to clinics, real estate, home services, e-commerce, retail, restaurants and professional offices" sizes="(min-width: 1024px) 600px, 100vw" aspect="aspect-[16/8]" />
          </Reveal>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {INDUSTRIES_SHOWCASE.map((ind, i) => (
            <Reveal key={ind.name} delay={(i % 4) * 0.05}>
              <Link href={ind.href} className="card group flex h-full flex-col overflow-hidden">
                <div className="relative aspect-[16/10] overflow-hidden rounded-t-2xl">
                  <Image src={ind.image} alt={ind.alt} fill sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw" className="object-cover transition duration-700 ease-out-expo group-hover:scale-105" />
                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-night-900 via-night-900/10 to-transparent" />
                </div>
                <div className="flex flex-1 flex-col p-5 pt-3">
                  <h3 className="font-display text-lg font-semibold text-white">{ind.name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-silver-400">{ind.text}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-electric-300 transition group-hover:text-white">Explore <Icon name="arrow" className="h-4 w-4 transition duration-250 ease-spring group-hover:translate-x-1" /></span>
                </div>
              </Link>
            </Reveal>
          ))}
          <Reveal delay={0.15}>
            <Link href={PRIMARY_CTA.href} className="card group flex h-full flex-col justify-center p-6">
              <span className="icon-tile"><Icon name="plus" className="h-5 w-5" strokeWidth={1.5} /></span>
              <h3 className="mt-4 font-display text-lg font-semibold text-white">Different industry?</h3>
              <p className="mt-2 text-sm leading-relaxed text-silver-400">If your business talks to customers or moves information between systems, we can automate it.</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-electric-300 group-hover:text-white">Talk to us <Icon name="arrow" className="h-4 w-4" /></span>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* F · SOFTWARE & TECHNOLOGY */}
      <section id="technology" className="section relative scroll-mt-24 overflow-hidden border-y border-white/[0.06] bg-night-900/50 py-24 lg:py-32">
        <div className="wrap relative grid items-center gap-12 lg:grid-cols-[1fr_1.15fr]">
          <div>
            <SectionHeading eyebrow="Software & technology" title={<>We design, integrate and <span className="text-gradient">deploy</span> the systems</>} intro="Behind every AI employee is real business software: CRMs, workflow engines, dashboards and communication platforms. We design it around your process, integrate it with what you already use and deploy it with monitoring from day one." />
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {SOFTWARE.map((s, i) => (
                <Reveal key={s.title} delay={i * 0.05}>
                  <div className="flex h-full gap-3.5 rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
                    <span className="icon-tile !h-9 !w-9"><Icon name={s.icon} className="h-[18px] w-[18px]" strokeWidth={1.5} /></span>
                    <span>
                      <span className="block text-sm font-semibold text-white">{s.title}</span>
                      <span className="mt-1 block text-xs leading-relaxed text-silver-400">{s.text}</span>
                    </span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
          <Reveal delay={0.08}>
            <ImageFrame src="/images/software-showcase.webp" alt="Business software screens: CRM, workflow automation, analytics, customer communications, website builder and AI agent monitoring" sizes="(min-width: 1024px) 680px, 100vw" aspect="aspect-[4/3]" fade="none" />
          </Reveal>
        </div>
      </section>

      {/* G · SERVICES */}
      <section id="services" className="wrap section scroll-mt-24">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading eyebrow="Services" title="Everything you need to automate, under one roof" intro="From a single workflow to a complete AI workforce, delivered by one team from strategy to support." />
          <Link href="/services" className="btn-ghost shrink-0">All services <Icon name="arrow" className="h-4 w-4" /></Link>
        </div>
        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.6fr]">
          <div className="hidden lg:block">
            <div className="sticky top-28">
              <ImageFrame src="/images/team-collaboration.webp" alt="A team of AI specialists collaborating at workstations with holographic dashboards" sizes="480px" aspect="aspect-[3/4]" position="55% center" />
            </div>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {SERVICES_LIST.map((s, i) => (
              <Reveal as="li" key={s.title} delay={(i % 2) * 0.05}>
                <Link href="/services" className="card group flex h-full gap-4 p-5">
                  <span className="icon-tile !h-10 !w-10"><Icon name={s.icon} className="h-5 w-5" strokeWidth={1.5} /></span>
                  <span className="flex-1">
                    <span className="block font-semibold text-white">{s.title}</span>
                    <span className="mt-1 block text-sm text-silver-400">{s.text}</span>
                  </span>
                  <Icon name="arrow" className="mt-0.5 h-4 w-4 shrink-0 text-silver-600 transition group-hover:translate-x-1 group-hover:text-cyan" />
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* H · CLIENTS & PORTFOLIO — names only; no client screenshots */}
      <section id="clients" className="wrap section scroll-mt-24">
        <SectionHeading center eyebrow="Clients & portfolio" title={<>Trusted by businesses on <span className="text-gradient">four continents</span></>} intro="Clinics, real estate, accounting and professional-services firms in the USA, UAE, Slovenia, Australia and Pakistan rely on our automation systems. Client interfaces stay private; our case studies show how we work." />
        <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {CLIENTS.map((c, i) => (
            <Reveal as="li" key={c.name} delay={(i % 4) * 0.05}>
              <div className="card flex h-full flex-col justify-between p-6">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-champagne">{c.sector}</span>
                <span className="mt-6 font-display text-lg font-semibold leading-snug text-white">{c.name}</span>
                <span className="mt-3 flex items-center gap-1.5 text-sm text-silver"><Icon name="globe" className="h-4 w-4 shrink-0 text-cyan" />{c.location}</span>
              </div>
            </Reveal>
          ))}
          <Reveal as="li" delay={0.15}>
            <Link href="/work" className="card group flex h-full flex-col justify-between !border-electric/25 !bg-electric/[0.06] p-6">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-electric-300">Portfolio</span>
              <span className="mt-6 inline-flex items-center gap-2 font-display text-lg font-semibold text-white">Read our case studies <Icon name="arrow" className="h-4 w-4 transition group-hover:translate-x-1" /></span>
            </Link>
          </Reveal>
        </ul>
        <p className="mt-6 text-center text-sm text-silver-400">Want to see it working first? <Link href="/demos" className="link">Try our live demos <Icon name="arrow" className="h-4 w-4" /></Link></p>
      </section>

      {/* I · HOW WE WORK */}
      <section id="process" className="wrap section scroll-mt-24">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <SectionHeading eyebrow="How we work" title={<>Four steps from idea to <span className="text-gradient">intelligent operations</span></>} intro="A clear, low-risk process. You always know what is being built, what it costs and when it goes live." />
            <ol className="mt-10 space-y-4">
              {PROCESS_STEPS.map((p, i) => (
                <Reveal as="li" key={p.n} delay={i * 0.06} className="card flex gap-5 p-5">
                  <span className="font-display text-3xl font-semibold text-transparent [-webkit-text-stroke:1px_rgba(79,216,247,.6)]">{p.n}</span>
                  <span>
                    <span className="block font-display text-lg font-semibold text-white">{p.title}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-silver-400">{p.text}</span>
                  </span>
                </Reveal>
              ))}
            </ol>
          </div>
          <Reveal delay={0.08}>
            <ImageFrame src="/images/strategy-analytics.webp" alt="AI strategist reviewing funnels, documents, analytics and a world map on holographic screens" sizes="(min-width: 1024px) 640px, 100vw" aspect="aspect-[4/5]" position="30% center">
              <GlassTag className="bottom-4 left-4">Monitored after launch</GlassTag>
            </ImageFrame>
          </Reveal>
        </div>
      </section>

      {/* FAQ — objections answered before the final ask */}
      <section className="wrap section" id="faq">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading eyebrow="Questions" title="Straight answers before you decide" intro="Can't find yours? Ask Nova, our AI assistant in the corner, or message us on WhatsApp." />
            <a href={SITE.whatsappLink} target="_blank" rel="noopener noreferrer" className="btn-ghost mt-8"><Icon name="whatsapp" className="h-4 w-4 text-emerald-300" /> Ask on WhatsApp</a>
          </div>
          <Faq items={FAQS} />
        </div>
      </section>

      {/* J · FINAL CTA */}
      <section className="wrap section">
        <div className="relative overflow-hidden rounded-3xl border border-cyan/20">
          <Image src="/images/hero-ai-headquarters.webp" alt="" fill sizes="(min-width: 1280px) 1216px, 100vw" className="object-cover object-[70%_center]" />
          <div className="absolute inset-0 bg-gradient-to-r from-night-950 via-night-950/90 to-night-950/40" />
          <div className="relative grid items-center gap-8 p-8 sm:p-14 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <span className="badge-premium">Consultation · no obligation</span>
              <h2 className="h-display mt-5 text-display-md">Ready to put your business on autopilot?</h2>
              <p className="mt-4 max-w-xl text-silver">Tell us which departments take the most time today. We'll map what can be automated, show you how it would work and send a fixed written quote.</p>
              <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-silver">
                {["Free consultation", "Fixed price before work starts", "A reply, usually within one business day"].map((t) => (
                  <li key={t} className="flex items-center gap-2"><Icon name="check" className="h-4 w-4 text-cyan" />{t}</li>
                ))}
              </ul>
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

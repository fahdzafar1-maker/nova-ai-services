import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { Icon } from "@/components/Icon";
import { CaseVisual } from "@/components/work/CaseVisual";
import { SITE, PRIMARY_CTA, TESTIMONIALS } from "@/lib/site";
import { CASE_STUDIES, CREDENTIALS, KIND_LABEL } from "@/lib/portfolio";
import { DEFAULT_DEMOS } from "@/lib/catalog";
import { POSTS } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Work & Case Studies",
  description: "AI automation case studies told as challenge, strategy, execution and results: voice and WhatsApp front desks, n8n lead engines, AI-enabled websites and full-stack platforms.",
  alternates: { canonical: "/work" },
};

const FRAMEWORK = [
  { n: "01", title: "Challenge", text: "The business problem in the owner's terms, and what it was costing." },
  { n: "02", title: "Strategy", text: "The decisions that shaped the system, and why." },
  { n: "03", title: "Execution", text: "What we built, step by step, and the tools behind it." },
  { n: "04", title: "Results", text: "What changed, with numbers only when they were measured." },
];

export default function WorkPage() {
  const [lead, ...rest] = [...CASE_STUDIES].sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
  const hasCredentials = CREDENTIALS.awards.length + CREDENTIALS.certifications.length + CREDENTIALS.media.length > 0;
  const posts = [...POSTS].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <>
      <PageHero eyebrow="Work & case studies" title={<>Systems we've built, <span className="text-gradient">and how they work</span></>}
        intro="Each project is told the same way: challenge, strategy, execution, results. Every one is labelled honestly as a client project, an in-house system we run ourselves, or a reference build on one of our demo brands.">
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href={PRIMARY_CTA.href} className="btn-primary btn-lg">{PRIMARY_CTA.label} <Icon name="arrow" className="h-4 w-4" /></Link>
          <Link href="/demos" className="btn-ghost btn-lg"><span className="live-dot" aria-hidden="true" /> Try the live demos</Link>
        </div>
      </PageHero>

      {/* AUTHORITY BAR — verifiable facts only */}
      <section className="wrap" aria-label="Track record">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.07] lg:grid-cols-5">
          {[
            [`${SITE.stats[0].value}`, "years delivering AI services"],
            [`${SITE.stats[1].value}`, "international clients on monthly services"],
            [`${SITE.stats[2].value}`, "automation systems delivered"],
            [`${DEFAULT_DEMOS.length}`, "live demos you can try"],
            [`${POSTS.length}`, "published guides with sources"],
          ].map(([v, l]) => (
            <div key={l} className="grid content-start bg-night-900 p-5 sm:p-6">
              <dt className="mt-1 text-sm text-silver-400">{l}</dt>
              <dd className="order-first font-display text-3xl font-semibold tabular-nums text-white">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-xs text-silver-600">{SITE.name} is a trade name of {SITE.legal.name}, SECP LLP Reg. No. {SITE.legal.secpNo}, NTN {SITE.legal.ntn}.</p>
      </section>

      {/* FEATURED CASE */}
      <section className="wrap section">
        <Reveal>
          <Link href={`/work/${lead.slug}`} className="card group grid overflow-hidden lg:grid-cols-[1.25fr_1fr]">
            <div className="p-4 sm:p-6"><CaseVisual visual={lead.visual} priority tall /></div>
            <div className="flex flex-col justify-center p-6 sm:p-10 lg:pl-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="badge-premium">{KIND_LABEL[lead.kind]}</span>
                <span className="kicker">{lead.industry} · {lead.year}</span>
              </div>
              <h2 className="h-display mt-5 text-3xl leading-tight sm:text-4xl">{lead.title}</h2>
              <p className="mt-4 text-silver-400">{lead.summary}</p>
              {lead.results.metrics.length > 0 && (
                <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-white/[0.07] pt-6">
                  {lead.results.metrics.slice(0, 4).map((m) => (
                    <div key={m.label} className="grid content-start"><dt className="text-xs text-silver-400">{m.label}</dt><dd className="order-first font-display text-2xl font-semibold tabular-nums text-white">{m.value}</dd></div>
                  ))}
                </dl>
              )}
              <span className="mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-electric-300 transition group-hover:text-white">Read the case study <Icon name="arrow" className="h-4 w-4 transition duration-250 ease-spring group-hover:translate-x-1" /></span>
            </div>
          </Link>
        </Reveal>

        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {rest.map((c, i) => (
            <Reveal key={c.slug} delay={i * 0.06}>
              <Link href={`/work/${c.slug}`} className="card group flex h-full flex-col overflow-hidden">
                <div className="p-3"><CaseVisual visual={c.visual} /></div>
                <div className="flex flex-1 flex-col p-6 pt-3">
                  <p className="kicker">{KIND_LABEL[c.kind]} · {c.industry}</p>
                  <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-white">{c.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-silver-400">{c.summary}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-electric-300 transition group-hover:text-white">Read the case study <Icon name="arrow" className="h-4 w-4 transition duration-250 ease-spring group-hover:translate-x-1" /></span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FRAMEWORK — how every case study is structured */}
      <section className="wrap section">
        <SectionHeading center eyebrow="How we tell a project" title={<>Four questions, <span className="text-gradient">answered every time</span></>} intro="So you can compare projects and judge our thinking, not just the screenshots." />
        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FRAMEWORK.map((f) => (
            <li key={f.n} className="card p-6">
              <span className="font-mono text-sm text-champagne">{f.n}</span>
              <h3 className="mt-3 font-display text-lg font-semibold text-white">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-silver-400">{f.text}</p>
            </li>
          ))}
        </ol>
        <p className="mx-auto mt-8 max-w-2xl text-center text-sm text-silver-400">
          <b className="text-white">Our rule for numbers:</b> a result appears here only when it was measured from the client's own systems and the client approved it. No estimates dressed up as outcomes.
        </p>
      </section>

      {/* CLIENT FEEDBACK — real, permissioned quotes only */}
      {TESTIMONIALS.length > 0 && (
        <section className="wrap section">
          <SectionHeading center eyebrow="Client feedback" title="In our clients' words" />
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <figure key={t.name} className="card flex h-full flex-col p-6">
                {t.result && <p className="font-display text-lg font-semibold text-champagne-300">{t.result}</p>}
                <blockquote className="mt-3 flex-1 leading-relaxed text-silver">&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption className="mt-5 text-sm"><b className="text-white">{t.name}</b><span className="block text-silver-400">{t.role}{t.company ? `, ${t.company}` : ""}</span></figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {/* RECOGNITION — awards, certifications, media; hidden until real entries exist */}
      {hasCredentials && (
        <section className="wrap section">
          <SectionHeading center eyebrow="Recognition" title="Awards, certifications and press" />
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              { label: "Awards", items: CREDENTIALS.awards.map((a) => ({ title: a.title, meta: `${a.issuer} · ${a.year}`, href: a.href })) },
              { label: "Certifications", items: CREDENTIALS.certifications.map((c) => ({ title: c.title, meta: `${c.issuer} · ${c.year}`, href: c.href })) },
              { label: "Featured in", items: CREDENTIALS.media.map((m) => ({ title: m.title, meta: `${m.outlet} · ${m.date}`, href: m.href })) },
            ].filter((g) => g.items.length).map((g) => (
              <div key={g.label} className="card p-6">
                <p className="kicker">{g.label}</p>
                <ul className="mt-4 space-y-4">
                  {g.items.map((it) => (
                    <li key={it.title} className="flex gap-3">
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-champagne/25 bg-champagne/[0.06] text-champagne"><Icon name="shield" className="h-4 w-4" strokeWidth={1.5} /></span>
                      <span>
                        {it.href ? <a href={it.href} target="_blank" rel="noopener noreferrer" className="font-semibold text-white hover:underline">{it.title}</a> : <b className="font-semibold text-white">{it.title}</b>}
                        <span className="block text-xs text-silver-400">{it.meta}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* THOUGHT LEADERSHIP — published, sourced research */}
      <section className="wrap section">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading eyebrow="Published research" title="We write down what we know" intro="Plain-language guides on AI receptionists, costs and lead response, each with its sources listed." />
          <Link href="/blog" className="btn-ghost shrink-0">All insights <Icon name="arrow" className="h-4 w-4" /></Link>
        </div>
        <ul className="mt-10 divide-y divide-white/[0.07] border-y border-white/[0.07]">
          {posts.map((p) => (
            <li key={p.slug}>
              <Link href={`/blog/${p.slug}`} className="group flex flex-col gap-1 py-5 sm:flex-row sm:items-center sm:gap-8">
                <time dateTime={p.date} className="font-mono text-xs tabular-nums text-silver-600 sm:w-28">{p.date}</time>
                <span className="flex-1 font-display text-lg font-semibold text-white transition group-hover:text-electric-300">{p.title}</span>
                <Icon name="arrow" className="hidden h-4 w-4 text-silver-600 transition duration-250 ease-spring group-hover:translate-x-1 group-hover:text-electric-300 sm:block" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* CTA */}
      <section className="wrap section">
        <div className="relative overflow-hidden rounded-3xl border border-cyan/20 bg-gradient-to-br from-electric/25 via-night-800 to-night-900 p-8 sm:p-14">
          <div className="relative grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <span className="badge-premium">Your project could be next</span>
              <h2 className="h-display mt-5 text-display-md">Let's write your challenge, strategy, execution and results.</h2>
              <p className="mt-4 max-w-xl text-silver">Tell us what's costing you leads or time. We'll show you a demo of how we'd solve it and send a fixed quote.</p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <Link href={PRIMARY_CTA.href} className="btn-primary btn-lg">{PRIMARY_CTA.label} <Icon name="arrow" className="h-4 w-4" /></Link>
              <Link href="/ai-front-desk#pricing" className="btn-ghost btn-lg">See pricing</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

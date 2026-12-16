import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/Reveal";
import { Icon } from "@/components/Icon";
import { BreadcrumbJsonLd } from "@/components/BreadcrumbJsonLd";
import { CaseVisual } from "@/components/work/CaseVisual";
import { SITE, PRIMARY_CTA } from "@/lib/site";
import { CASE_STUDIES, KIND_LABEL } from "@/lib/portfolio";

export const dynamicParams = false;
export function generateStaticParams() { return CASE_STUDIES.map((c) => ({ slug: c.slug })); }

const find = (slug: string) => CASE_STUDIES.find((c) => c.slug === slug);

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = find((await params).slug);
  if (!c) return { title: "Not found" };
  return {
    title: `${c.title} · Case study`,
    description: c.summary,
    alternates: { canonical: `/work/${c.slug}` },
    openGraph: { title: c.title, description: c.summary, url: `/work/${c.slug}`, images: [{ url: c.visual.type === "image" ? c.visual.src : "/og.png" }] },
  };
}

const KIND_NOTE: Record<string, string> = {
  "in-house": "A system we built and run in our own business.",
  reference: "A complete build on one of our demo brands, published so you can inspect and try it. Its results describe what was built, not a client's revenue.",
  client: "A client project, published with the client's permission.",
};

function Chapter({ n, id, title, headline, children }: { n: string; id: string; title: string; headline: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-28 border-t border-white/[0.07] pt-12">
      <p className="font-mono text-xs uppercase tracking-[0.24em] text-champagne">{n} · {title}</p>
      <h2 className="h-display mt-4 text-2xl leading-tight sm:text-3xl">{headline}</h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const c = find((await params).slug);
  if (!c) notFound();
  const i = CASE_STUDIES.indexOf(c);
  const next = CASE_STUDIES[(i + 1) % CASE_STUDIES.length];
  const base = SITE.url.replace(/\/$/, "");

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: c.title,
    description: c.summary,
    about: c.industry,
    author: { "@type": "Organization", name: SITE.name, url: SITE.url },
    publisher: { "@type": "Organization", name: SITE.name },
    url: `${base}/work/${c.slug}`,
    image: c.visual.type === "image" ? `${base}${c.visual.src}` : `${base}/og.png`,
    keywords: c.execution.stack.join(", "),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <BreadcrumbJsonLd items={[{ name: "Work", path: "/work" }, { name: c.title, path: `/work/${c.slug}` }]} />

      {/* HEADER */}
      <section className="relative -mt-[72px] overflow-hidden pt-[72px]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_70%_at_50%_0%,rgba(61,139,255,.16),transparent_65%)]" />
        <div className="grid-bg absolute inset-0" />
        <div className="wrap relative pb-12 pt-14 sm:pt-20">
          <Link href="/work" className="link text-sm"><Icon name="arrow" className="h-4 w-4 rotate-180" /> All work</Link>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <span className="badge-premium">{KIND_LABEL[c.kind]}</span>
            <span className="kicker">{c.industry} · {c.year}</span>
          </div>
          <h1 className="h-display mt-5 max-w-4xl text-display-lg">{c.title}</h1>
          <p className="lede mt-6 max-w-3xl text-silver">{c.summary}</p>
          <p className="mt-3 max-w-3xl text-sm text-silver-600">{KIND_NOTE[c.kind]}</p>
        </div>
      </section>

      <div className="wrap"><Reveal><CaseVisual visual={c.visual} priority tall /></Reveal></div>

      {/* BODY: sticky snapshot + the four chapters */}
      <div className="wrap section !mt-20 grid gap-12 lg:grid-cols-[280px_1fr] lg:gap-16">
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <dl className="card space-y-5 p-6 text-sm">
            <div><dt className="kicker">Client</dt><dd className="mt-1 text-white">{c.client}</dd></div>
            <div><dt className="kicker">Industry</dt><dd className="mt-1 text-white">{c.industry}</dd></div>
            <div><dt className="kicker">Year</dt><dd className="mt-1 text-white">{c.year}</dd></div>
            <div><dt className="kicker">Stack</dt><dd className="mt-2 flex flex-wrap gap-1.5">{c.execution.stack.map((t) => <span key={t} className="chip">{t}</span>)}</dd></div>
          </dl>
          <nav aria-label="Case study sections" className="mt-6 hidden lg:block">
            <ol className="space-y-2 text-sm">
              {[["challenge", "Challenge"], ["strategy", "Strategy"], ["execution", "Execution"], ["results", "Results"]].map(([id, t], k) => (
                <li key={id}><a href={`#${id}`} className="flex gap-3 text-silver-400 transition hover:text-white"><span className="font-mono text-champagne">0{k + 1}</span>{t}</a></li>
              ))}
            </ol>
          </nav>
          {c.demoSlug && <Link href={`/demos/${c.demoSlug}`} className="btn-ghost mt-6 w-full"><span className="live-dot" aria-hidden="true" /> Try the live demo</Link>}
        </aside>

        <article className="min-w-0 space-y-16">
          <Chapter n="01" id="challenge" title="Challenge" headline={c.challenge.headline}>
            <div className="max-w-2xl space-y-4 text-lg leading-relaxed text-silver">{c.challenge.paragraphs.map((p) => <p key={p}>{p}</p>)}</div>
          </Chapter>

          <Chapter n="02" id="strategy" title="Strategy" headline={c.strategy.headline}>
            <div className="grid gap-4 sm:grid-cols-2">
              {c.strategy.points.map((p) => (
                <div key={p.title} className="card p-5">
                  <h3 className="font-display text-base font-semibold text-white">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-silver-400">{p.text}</p>
                </div>
              ))}
            </div>
          </Chapter>

          <Chapter n="03" id="execution" title="Execution" headline={c.execution.headline}>
            <ol className="relative space-y-4 before:absolute before:bottom-4 before:left-[15px] before:top-4 before:w-px before:bg-gradient-to-b before:from-electric/50 before:to-transparent">
              {c.execution.steps.map((s, k) => (
                <li key={s} className="relative flex gap-4">
                  <span className="relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full border border-electric/30 bg-night-950 font-mono text-xs text-electric-300">{k + 1}</span>
                  <p className="pt-1 leading-relaxed text-silver">{s}</p>
                </li>
              ))}
            </ol>
          </Chapter>

          <Chapter n="04" id="results" title="Results" headline={c.results.headline}>
            {c.results.metrics.length > 0 && (
              <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.07] sm:grid-cols-4">
                {c.results.metrics.map((m) => (
                  <div key={m.label} className="grid content-start bg-night-900 p-5">
                    <dt className="mt-1 text-sm text-silver-400">{m.label}{m.note && <span className="block text-xs text-silver-600">{m.note}</span>}</dt>
                    <dd className="order-first font-display text-4xl font-semibold tabular-nums text-white">{m.value}</dd>
                  </div>
                ))}
              </dl>
            )}
            <ul className="mt-6 space-y-3">
              {c.results.outcomes.map((o) => <li key={o} className="flex gap-3 text-silver"><Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-champagne" />{o}</li>)}
            </ul>
            {c.feedback && (
              <figure className="panel mt-10 border-champagne/25 p-8">
                <blockquote className="font-serif text-2xl italic leading-snug text-white sm:text-3xl">&ldquo;{c.feedback.quote}&rdquo;</blockquote>
                <figcaption className="mt-5 text-sm"><b className="text-white">{c.feedback.name}</b><span className="text-silver-400"> · {c.feedback.role}</span></figcaption>
              </figure>
            )}
          </Chapter>
        </article>
      </div>

      {/* NEXT + CTA */}
      <section className="wrap section">
        <div className="grid gap-5 lg:grid-cols-[1fr_1.3fr]">
          <Link href={`/work/${next.slug}`} className="card group flex flex-col justify-between p-7">
            <p className="kicker">Next case study</p>
            <p className="mt-3 font-display text-xl font-semibold leading-snug text-white">{next.title}</p>
            <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-electric-300 transition group-hover:text-white">Read it <Icon name="arrow" className="h-4 w-4 transition duration-250 ease-spring group-hover:translate-x-1" /></span>
          </Link>
          <div className="relative overflow-hidden rounded-3xl border border-cyan/20 bg-gradient-to-br from-electric/25 via-night-800 to-night-900 p-8">
            <h2 className="h-display text-2xl sm:text-3xl">Want a system like this for your business?</h2>
            <p className="mt-3 text-silver">We'll show you a demo built around your enquiries and send a fixed quote. No obligation.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href={PRIMARY_CTA.href} className="btn-primary btn-lg">{PRIMARY_CTA.label} <Icon name="arrow" className="h-4 w-4" /></Link>
              <Link href="/ai-front-desk#pricing" className="btn-ghost btn-lg">See pricing</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

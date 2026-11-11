import Link from "next/link";

export type FaqItem = { q: string; a: string; link?: { href: string; label: string } };

// Accessible accordion (native <details>); answers are plain strings so pages can reuse them in FAQPage JSON-LD.
export function Faq({ items }: { items: FaqItem[] }) {
  return (
    <div className="space-y-3">
      {items.map((f) => (
        <details key={f.q} className="group card p-0 [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-semibold text-white">
            {f.q}
            <span aria-hidden="true" className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-white/10 text-champagne transition duration-400 ease-spring group-open:rotate-45 group-open:border-champagne/40">+</span>
          </summary>
          <p className="px-5 pb-5 text-sm leading-relaxed text-silver-400">
            {f.a}{f.link && <> <Link href={f.link.href} className="link">{f.link.label}</Link>.</>}
          </p>
        </details>
      ))}
    </div>
  );
}

export const faqJsonLd = (items: FaqItem[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

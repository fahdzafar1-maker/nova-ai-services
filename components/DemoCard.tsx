import Link from "next/link";
import type { Demo } from "@/lib/catalog";
import { DemoPreview } from "./DemoPreview";
import { Icon } from "./Icon";

export function DemoCard({ demo, priority = false }: { demo: Demo; priority?: boolean }) {
  return (
    <Link href={`/demos/${demo.slug}`} className="card group flex h-full flex-col overflow-hidden" data-priority={priority || undefined}>
      <div className="relative h-44 overflow-hidden border-b border-white/[0.06] bg-gradient-to-br from-night-700/60 to-night-950 p-4">
        <div className="grid-bg absolute inset-0 opacity-60" />
        <div className="relative h-full"><DemoPreview slug={demo.slug} /></div>
        <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-night-950/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-silver ring-1 ring-white/10 backdrop-blur"><span className="live-dot !h-1.5 !w-1.5" aria-hidden="true" />Live demo</span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="kicker">{demo.category}</p>
        <h3 className="mt-1.5 font-display text-lg font-semibold text-white">{demo.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-silver-400">{demo.summary}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">{demo.tags.slice(0, 4).map((t) => <span key={t} className="chip">{t}</span>)}</div>
        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-electric-300 transition group-hover:text-white">Open demo <Icon name="arrow" className="h-4 w-4 transition duration-250 ease-spring group-hover:translate-x-1" /></span>
      </div>
    </Link>
  );
}

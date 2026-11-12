import Image from "next/image";
import { DemoPreview } from "@/components/DemoPreview";
import type { CaseStudy } from "@/lib/portfolio";

// Case-study visual inside a quiet browser frame: a real screenshot, or the live demo's illustrated preview.
export function CaseVisual({ visual, priority = false, tall = false }: { visual: CaseStudy["visual"]; priority?: boolean; tall?: boolean }) {
  return (
    <figure className="panel !rounded-2xl">
      <div className="flex items-center gap-1.5 border-b border-white/[0.06] px-4 py-3" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" /><span className="h-2.5 w-2.5 rounded-full bg-white/15" /><span className="h-2.5 w-2.5 rounded-full bg-white/15" />
      </div>
      {visual.type === "image" ? (
        <div className={`relative ${tall ? "aspect-[16/9]" : "aspect-[16/10]"} ${visual.fit === "contain" ? "bg-[#26262f]" : "bg-night-950"}`}>
          <Image src={visual.src} alt={visual.alt} fill priority={priority} sizes="(min-width: 1024px) 60vw, 100vw" className={visual.fit === "contain" ? "object-contain p-2" : "object-cover object-top"} />
        </div>
      ) : (
        <div className={`relative ${tall ? "aspect-[16/9]" : "aspect-[16/10]"} grid place-items-center overflow-hidden bg-gradient-to-br from-night-700/60 to-night-950`} role="img" aria-label={visual.alt}>
          <div className="grid-bg absolute inset-0 opacity-60" />
          {/* Previews are drawn at demo-card size (h-44), so scale the whole thing rather than stretching it. */}
          <div className={`relative h-44 w-72 ${tall ? "scale-125 sm:scale-[1.7]" : "scale-90 sm:scale-100"}`}><DemoPreview slug={visual.demoSlug} /></div>
          <span className="absolute bottom-3 right-3 rounded-full bg-night-950/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-silver-400 ring-1 ring-white/10">Demo UI · synthetic data</span>
        </div>
      )}
    </figure>
  );
}

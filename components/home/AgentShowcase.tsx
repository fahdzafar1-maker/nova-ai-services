import { AGENTS } from "@/lib/home";
import { Reveal } from "@/components/Reveal";
import { Icon } from "@/components/Icon";
import { ImageFrame, GlassTag } from "./ImageFrame";

// One premium row per AI employee, alternating image side on desktop. Each row is an anchor target
// so the department index above can jump straight to it.
export function AgentShowcase() {
  return (
    <div className="mt-16 space-y-20 lg:space-y-28">
      {AGENTS.map((a, i) => {
        const flip = i % 2 === 1;
        return (
          <article key={a.id} id={`agent-${a.id}`} className="scroll-mt-28" aria-labelledby={`agent-${a.id}-title`}>
            <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
              <Reveal className={flip ? "lg:order-2" : ""}>
                <ImageFrame src={a.image} alt={a.alt} sizes="(min-width: 1024px) 600px, 100vw" position="center 30%">
                  <GlassTag className="bottom-4 left-4">{a.role}</GlassTag>
                  <span className="absolute right-4 top-4 font-mono text-xs tracking-[0.2em] text-white/70">{String(i + 1).padStart(2, "0")} / {String(AGENTS.length).padStart(2, "0")}</span>
                </ImageFrame>
              </Reveal>
              <Reveal delay={0.08} className={flip ? "lg:order-1" : ""}>
                <p className="kicker">AI employee · {String(i + 1).padStart(2, "0")}</p>
                <h3 id={`agent-${a.id}-title`} className="h-display mt-3 text-3xl sm:text-4xl">{a.name}</h3>
                <p className="lede mt-4">{a.summary}</p>
                <div className="mt-7 grid gap-6 sm:grid-cols-2">
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-silver-600">Automates</h4>
                    <ul className="mt-3 space-y-2.5 text-sm text-silver">
                      {a.automates.map((t) => (
                        <li key={t} className="flex gap-2.5"><Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />{t}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-silver-600">Connects with</h4>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {a.connects.map((c) => <li key={c} className="chip">{c}</li>)}
                    </ul>
                  </div>
                </div>
                <p className="mt-7 border-l-2 border-electric/60 pl-4 text-sm leading-relaxed text-white">
                  <span className="font-semibold text-electric-300">How it helps: </span>{a.impact}
                </p>
              </Reveal>
            </div>
          </article>
        );
      })}
    </div>
  );
}

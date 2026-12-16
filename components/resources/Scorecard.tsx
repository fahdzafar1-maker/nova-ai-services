"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { CHECKS, band } from "@/lib/scorecard";
import { track } from "@/lib/track";
import { PRIMARY_CTA } from "@/lib/site";
import { Icon } from "@/components/Icon";

// Free self-check (score visible to everyone) + action plan unlocked with name and email.
// The plan is shown even if saving fails: the visitor still gets the value, and we say honestly that it wasn't saved.
export function Scorecard() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [f, setF] = useState({ name: "", email: "", consent: false, website: "" });
  const [state, setState] = useState<"idle" | "sending" | "unlocked">("idle");
  const [saved, setSaved] = useState(true);
  const [error, setError] = useState("");
  const started = useRef<number | null>(null);

  const score = CHECKS.filter((c) => checked[c.id]).length;
  const gaps = CHECKS.filter((c) => !checked[c.id]);
  const b = band(score);
  const answered = Object.keys(checked).length > 0;

  const toggle = (id: string) => {
    if (!answered) track("magnet_start", { resource: "lead-response-scorecard" });
    setChecked((p) => ({ ...p, [id]: !p[id] }));
  };
  const set = (k: keyof typeof f, v: string | boolean) => {
    if (!started.current) started.current = Date.now();
    setF((p) => ({ ...p, [k]: v }));
  };

  async function unlock(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (f.name.trim().length < 2) return setError("Please enter your name.");
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email.trim())) return setError("Please enter a valid email address.");
    if (!f.consent) return setError("Please tick the box so we can contact you about your results.");
    setState("sending");
    let ok = false;
    try {
      const res = await fetch("/api/lead-magnet", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...f, resource: "lead-response-scorecard", score, gaps: gaps.map((g) => g.id), startedAt: started.current ?? undefined }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.status === 422 || res.status === 429 || res.status === 400) {
        setState("idle");
        return setError(data.error || "Please check your details and try again.");
      }
      ok = Boolean(data.saved);
    } catch { /* network error: still show the plan */ }
    setSaved(ok);
    setState("unlocked");
    if (ok) { track("lead_magnet_submit", { resource: "lead-response-scorecard", score }); track("generate_lead", { source: "lead_magnet" }); }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.25fr_1fr]">
      {/* Checks */}
      <fieldset className="card p-6 sm:p-8">
        <legend className="sr-only">Tick everything that is true for your business today</legend>
        <p className="kicker">Tick what's true for your business today</p>
        {(["Answer", "Book", "Follow up", "Measure"] as const).map((area) => (
          <div key={area} className="mt-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-champagne">{area}</p>
            <ul className="mt-3 space-y-2">
              {CHECKS.filter((c) => c.area === area).map((c) => (
                <li key={c.id}>
                  <label htmlFor={`chk-${c.id}`} className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition ${checked[c.id] ? "border-electric/40 bg-electric/[0.07]" : "border-white/[0.07] hover:border-white/20"}`}>
                    <input id={`chk-${c.id}`} type="checkbox" checked={Boolean(checked[c.id])} onChange={() => toggle(c.id)} className="mt-0.5 h-4 w-4 shrink-0 accent-[#3D8BFF]" />
                    <span className="text-sm leading-relaxed text-silver">{c.text}</span>
                  </label>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </fieldset>

      {/* Result + gate */}
      <div className="lg:sticky lg:top-28 lg:self-start">
        <div className="panel p-6 sm:p-8" aria-live="polite">
          <p className="kicker">Your score</p>
          <p className="mt-2 font-display text-6xl font-semibold tabular-nums text-white">{score}<span className="text-2xl text-silver-400">/12</span></p>
          <p className={`mt-1 font-semibold ${answered ? b.tone : "text-silver-400"}`}>{answered ? b.label : "Tick the boxes to see your score"}</p>
          {answered && <p className="mt-3 text-sm leading-relaxed text-silver-400">{b.text}</p>}

          {state !== "unlocked" ? (
            <form onSubmit={unlock} className="mt-6 space-y-3 border-t border-white/[0.07] pt-6" noValidate>
              <p className="font-semibold text-white">Get your personalised action plan</p>
              <p className="text-sm text-silver-400">A practical fix for each of your {gaps.length} gaps, with examples you can try. Free.</p>
              <div><label htmlFor="m-name" className="label">Name</label><input id="m-name" className="field" autoComplete="name" value={f.name} onChange={(e) => set("name", e.target.value)} /></div>
              <div><label htmlFor="m-email" className="label">Work email</label><input id="m-email" type="email" className="field" autoComplete="email" value={f.email} onChange={(e) => set("email", e.target.value)} /></div>
              <div className="hidden" aria-hidden="true"><label htmlFor="m-website">Website</label><input id="m-website" tabIndex={-1} autoComplete="off" value={f.website} onChange={(e) => set("website", e.target.value)} /></div>
              <label htmlFor="m-consent" className="flex items-start gap-2.5 text-xs leading-relaxed text-silver-400">
                <input id="m-consent" type="checkbox" checked={f.consent} onChange={(e) => set("consent", e.target.checked)} className="mt-0.5 h-4 w-4 accent-[#3D8BFF]" />
                You may contact me about my results by email. No spam; unsubscribe any time.
              </label>
              {error && <p className="text-sm text-danger" role="alert">{error}</p>}
              <button type="submit" disabled={state === "sending"} className="btn-primary btn-lg w-full">{state === "sending" ? "Unlocking…" : "Unlock my action plan"}</button>
            </form>
          ) : (
            <div className="mt-6 border-t border-white/[0.07] pt-6">
              <p className="font-semibold text-white">Your action plan</p>
              {!saved && <p className="mt-2 text-xs text-silver-400">We couldn't save your details just now, so we won't be in touch automatically. Your plan is below.</p>}
              {gaps.length === 0 ? (
                <p className="mt-3 text-sm text-silver">No gaps. Impressive. The next step is making sure all of this keeps working without depending on one person.</p>
              ) : (
                <ol className="mt-4 space-y-4">
                  {gaps.map((g, i) => (
                    <li key={g.id} className="flex gap-3">
                      <span className="mt-0.5 font-mono text-xs text-champagne">{String(i + 1).padStart(2, "0")}</span>
                      <div>
                        <p className="text-sm text-white">{g.fix}</p>
                        <Link href={g.href} className="link mt-1 text-xs">{g.link} <Icon name="arrow" className="h-3.5 w-3.5" /></Link>
                      </div>
                    </li>
                  ))}
                </ol>
              )}
              <Link href={PRIMARY_CTA.href} className="btn-primary btn-lg mt-6 w-full">Fix these with a free demo <Icon name="arrow" className="h-4 w-4" /></Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

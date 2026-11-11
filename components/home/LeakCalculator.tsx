"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { track } from "@/lib/track";
import { PRIMARY_CTA } from "@/lib/site";

// Cost-of-inaction calculator. Every number comes from the visitor's own inputs,
// so the urgency it creates is honest: no invented benchmarks or guarantees.
const FIELDS = [
  { key: "leads", label: "Enquiries per month", hint: "Calls, WhatsApp, DMs, forms", min: 20, max: 2000, step: 10, fmt: (v: number) => v.toLocaleString() },
  { key: "missed", label: "Missed or answered late", hint: "After hours, busy lines, slow replies", min: 5, max: 70, step: 1, fmt: (v: number) => `${v}%` },
  { key: "close", label: "Close rate when you do reply fast", hint: "Enquiries that become customers", min: 5, max: 60, step: 1, fmt: (v: number) => `${v}%` },
  { key: "value", label: "Average customer value", hint: "First job, order or booking (USD)", min: 50, max: 10000, step: 50, fmt: (v: number) => `$${v.toLocaleString()}` },
] as const;

type Key = (typeof FIELDS)[number]["key"];

export function LeakCalculator() {
  const [v, setV] = useState<Record<Key, number>>({ leads: 300, missed: 25, close: 20, value: 400 });
  const touched = useRef(false);

  const lostCustomers = (v.leads * v.missed * v.close) / 10000;
  const monthly = Math.round(lostCustomers * v.value);
  const yearly = monthly * 12;

  const set = (k: Key, n: number) => {
    if (!touched.current) { touched.current = true; track("calculator_use"); }
    setV((p) => ({ ...p, [k]: n }));
  };

  return (
    <div className="card grid overflow-hidden lg:grid-cols-[1.15fr_1fr]">
      <div className="space-y-6 p-6 sm:p-8">
        {FIELDS.map((f) => (
          <div key={f.key}>
            <div className="flex items-baseline justify-between gap-4">
              <label htmlFor={`calc-${f.key}`} className="text-sm font-semibold text-white">{f.label}</label>
              <output htmlFor={`calc-${f.key}`} className="font-mono text-sm text-cyan">{f.fmt(v[f.key])}</output>
            </div>
            <p className="text-xs text-silver-600">{f.hint}</p>
            <input id={`calc-${f.key}`} type="range" min={f.min} max={f.max} step={f.step} value={v[f.key]}
              onChange={(e) => set(f.key, Number(e.target.value))}
              className="mt-3 w-full accent-[#3DD8FF]" />
          </div>
        ))}
      </div>
      <div className="relative flex flex-col justify-center border-t border-white/[0.07] bg-gradient-to-br from-rose-500/[0.08] via-night-900 to-night-950 p-6 sm:p-8 lg:border-l lg:border-t-0">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rose-300">Estimated revenue slipping away</p>
        <p className="mt-3 font-display text-5xl font-semibold tracking-tight text-white sm:text-6xl" aria-live="polite">
          ${monthly.toLocaleString()}<span className="text-xl text-silver-400">/mo</span>
        </p>
        <p className="mt-2 text-silver">
          That is <b className="text-white">${yearly.toLocaleString()} a year</b> and about <b className="text-white">{Math.round(lostCustomers)} customers a month</b> who
          reached out but never heard back in time.
        </p>
        <Link href={PRIMARY_CTA.href} onClick={() => track("cta_click", { location: "calculator" })} className="btn-primary mt-7 self-start !px-6 !py-3.5">
          Show me how to recover it
        </Link>
        <p className="mt-4 text-xs leading-relaxed text-silver-600">An estimate from the numbers you entered, not a promise of results. In your free demo we work through your real figures with you.</p>
      </div>
    </div>
  );
}

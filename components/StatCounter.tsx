"use client";
import { useEffect, useRef, useState } from "react";

// Counts up once when scrolled into view. Plain rAF + IntersectionObserver (no animation library).
// Server HTML shows the final value, so the number is right before JS loads and for crawlers.
export function StatCounter({ value, suffix = "", label }: { value: number; suffix?: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [n, setN] = useState(value);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now(), dur = 1600;
      const step = (t: number) => {
        const p = Math.min(1, (t - t0) / dur);
        setN(Math.round(value * (1 - Math.pow(1 - p, 4)))); // ease-out
        if (p < 1) raf = requestAnimationFrame(step);
      };
      setN(0);
      raf = requestAnimationFrame(step);
    }, { rootMargin: "-40px" });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [value]);
  return (
    <div ref={ref} className="relative overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.025] p-6">
      <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-electric/10 blur-2xl" />
      <div className="font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl">
        <span aria-hidden="true">{n}{suffix}</span><span className="sr-only">{value}{suffix}</span>
      </div>
      <p className="mt-2 text-sm leading-snug text-silver-400">{label}</p>
    </div>
  );
}

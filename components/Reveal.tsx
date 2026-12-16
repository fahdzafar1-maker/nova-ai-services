"use client";
import { useEffect, useRef, type ReactNode } from "react";

// Scroll reveal without an animation library: one IntersectionObserver + a CSS transition (.reveal in globals.css).
// Content is visible in the server HTML; the hidden start state applies only once JS has marked <html class="js">.
// Use as="li" inside lists so <ol>/<ul> keep valid children.
export function Reveal({ children, delay = 0, className = "", as: Tag = "div" }: { children: ReactNode; delay?: number; className?: string; as?: "div" | "li" }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add("is-in"); io.disconnect(); }
    }, { rootMargin: "0px 0px -60px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref as never} className={`reveal ${className}`} style={delay ? { transitionDelay: `${delay}s` } : undefined}>
      {children}
    </Tag>
  );
}

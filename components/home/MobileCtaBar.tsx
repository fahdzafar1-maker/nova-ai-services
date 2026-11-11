"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { PRIMARY_CTA, SITE } from "@/lib/site";
import { Icon } from "@/components/Icon";

// Sticky bottom bar on phones, shown once the visitor scrolls past the hero,
// so the main action is always one tap away. Right padding leaves room for the chat launcher.
export function MobileCtaBar() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 640);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <div className={`fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-night-950/90 py-3 pl-3 pr-[84px] backdrop-blur-xl transition-transform duration-300 sm:hidden ${show ? "translate-y-0" : "translate-y-full"}`} aria-hidden={!show}>
      <div className="flex gap-2">
        <Link href={PRIMARY_CTA.href} tabIndex={show ? 0 : -1} className="btn-primary flex-1">{PRIMARY_CTA.label}</Link>
        <a href={SITE.whatsappLink} target="_blank" rel="noopener noreferrer" tabIndex={show ? 0 : -1} className="btn-ghost !px-4" aria-label="Chat on WhatsApp">
          <Icon name="whatsapp" className="h-5 w-5 text-emerald-300" />
        </a>
      </div>
    </div>
  );
}

import Image from "next/image";
import type { ReactNode } from "react";

// Framed artwork: hairline border, inner highlight and a navy fade so supplied images sit inside the dark UI
// instead of floating on it. Children render on top (labels, floating glass chips).
export function ImageFrame({
  src, alt, sizes, priority = false, aspect = "aspect-[16/9]", position = "center", className = "", fade = "bottom", children,
}: {
  src: string; alt: string; sizes: string; priority?: boolean; aspect?: string; position?: string; className?: string;
  fade?: "bottom" | "left" | "none"; children?: ReactNode;
}) {
  return (
    <div className={`img-frame group ${aspect} ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover transition duration-700 ease-out-expo group-hover:scale-[1.03]" style={{ objectPosition: position }} />
      {fade === "bottom" && <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-night-950/80 via-night-950/10 to-transparent" />}
      {fade === "left" && <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-night-950/85 via-night-950/30 to-transparent" />}
      {children}
    </div>
  );
}

// Small floating glass label placed over an image (position with Tailwind classes, e.g. "left-4 top-4").
export function GlassTag({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span className={`glass-tag absolute ${className}`}>
      <span className="live-dot !h-1.5 !w-1.5" aria-hidden="true" />
      {children}
    </span>
  );
}

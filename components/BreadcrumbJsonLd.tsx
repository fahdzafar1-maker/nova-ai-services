import { SITE } from "@/lib/site";

// BreadcrumbList structured data (no visible UI): helps Google show "Home › Solutions › …" in results.
export function BreadcrumbJsonLd({ items }: { items: { name: string; path: string }[] }) {
  const base = SITE.url.replace(/\/$/, "");
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: `${base}${it.path === "/" ? "" : it.path}` })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Scorecard } from "@/components/resources/Scorecard";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Free Lead Response Scorecard: Where Are You Losing Enquiries?",
  description: "A free 2-minute self-check for service businesses: 12 questions on answering, booking, follow-up and measurement, with a personalised action plan for every gap.",
  alternates: { canonical: "/resources/lead-response-scorecard" },
};

export default function ScorecardPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Lead Response Scorecard",
    description: metadata.description,
    publisher: { "@type": "Organization", name: SITE.name, url: SITE.url },
    isAccessibleForFree: true,
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero eyebrow="Free resource · 2 minutes" title={<>Where is your business <span className="text-gradient">losing enquiries?</span></>}
        intro="Twelve quick checks across answering, booking, follow-up and measurement. Your score is instant. Add your email to unlock a practical fix for every gap." />
      <section className="wrap pb-8">
        <Scorecard />
      </section>
    </>
  );
}

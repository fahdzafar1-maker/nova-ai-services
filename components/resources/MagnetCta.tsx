import Link from "next/link";
import { Icon } from "@/components/Icon";

// Promo for the Lead Response Scorecard. Placed where visitors are researching (blog, solutions),
// so they get a useful next step that isn't yet a sales conversation.
export function MagnetCta({ className = "" }: { className?: string }) {
  return (
    <aside className={`panel grid items-center gap-6 border-champagne/25 p-6 sm:p-8 md:grid-cols-[1fr_auto] ${className}`} aria-label="Free lead response scorecard">
      <div>
        <span className="badge-premium">Free · 2 minutes</span>
        <p className="mt-4 font-display text-xl font-semibold text-white sm:text-2xl">Where is your business losing enquiries?</p>
        <p className="mt-2 text-sm text-silver-400">Take the 12-point Lead Response Scorecard and get a personalised action plan for every gap.</p>
      </div>
      <Link href="/resources/lead-response-scorecard" className="btn-premium btn-lg">Get my score <Icon name="arrow" className="h-4 w-4" /></Link>
    </aside>
  );
}

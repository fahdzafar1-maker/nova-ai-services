// Single source of truth for approved company facts.
// The AI assistant is only allowed to state facts that appear in this file
// (plus the published services list). Edit here, redeploy, and every page + the AI update together.

export const SITE = {
  name: "Fahd AI Services",
  shortName: "Fahd AI",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.fahdaiservices.com", // www is the live canonical host
  tagline: "Build Smarter. Automate Faster. Grow Without Limits.",
  description:
    "We build intelligent AI agents, automated workflows, custom websites, and business systems that help companies save time, improve customer experience, and scale their operations.",
  founder: "Fahd Zafar",
  email: "info@fahdaiservices.com",
  whatsapp: "+92 346 6998833",
  whatsappLink: "https://wa.me/923466998833",
  location: "Pakistan · serving clients worldwide",
  // Legal entity behind the trade name. Must match the SECP / FBR certificates exactly
  // (Meta Business Verification compares these with the documents).
  legal: {
    name: "Zafar Ullah Khan and Sons LLP",
    secpNo: "0291410",
    ntn: "I353516",
    address: "1st Floor, Zafar Medicine, Tank Adda Chowk, Dera Ismail Khan, Khyber Pakhtunkhwa, Pakistan",
    country: "Pakistan",
  },
  // Company milestones — confirmed by the owner (Oct 2026; delivered projects updated to 18 on 16 Dec 2026). Update here when they change.
  stats: [
    { value: 2, suffix: "", label: "Years delivering AI services" },
    { value: 8, suffix: "", label: "International clients on monthly services" },
    { value: 18, suffix: "", label: "Automation products delivered (one-time projects)" },
    { value: 24, suffix: "/7", label: "Systems that answer while you sleep" },
  ],
} as const;

export const NAV = [
  { href: "/solutions", label: "Solutions" },
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/demos", label: "Live Demos" },
  { href: "/ai-front-desk", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

// Primary conversion offer, used by the nav, homepage and sticky mobile bar.
export const PRIMARY_CTA = { href: "/contact?type=consultation", label: "Book a Consultation" } as const;

// Real client testimonials ONLY, each with the client's written permission.
// The homepage testimonial section stays hidden while this list is empty —
// never add placeholder or invented quotes here.
export const TESTIMONIALS: { quote: string; name: string; role: string; company?: string; result?: string }[] = [];

export const INDUSTRIES = [
  "Real estate",
  "Clinics & hospitals",
  "Aesthetics & skin care",
  "Restaurants & cafés",
  "Home services & HVAC",
  "E-commerce & retail",
  "Pharmacies",
  "Hotels & bookings",
  "Agencies & consultants",
  "Education & coaching",
] as const;

export const BUDGETS = ["Not sure yet", "Under $500", "$500 – $1,500", "$1,500 – $5,000", "$5,000+", "Monthly retainer"] as const;

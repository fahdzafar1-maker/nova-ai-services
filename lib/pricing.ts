// AI Front Desk plans — owner-approved starting prices (Nov 2026). Single source for the
// /ai-front-desk page, its JSON-LD and the contact form's ?plan= prefill.
// Rule: change prices or inclusions only with the owner's approval.

export type Plan = {
  id: "launch" | "growth" | "scale";
  name: string;
  tagline: string;
  setup: number | null; // USD, one-time "from" price; null = custom quote
  monthly: number | null; // USD per month, "from"
  bestFor: string;
  includes: string[];
  recommended?: boolean;
};

export const PLANS: Plan[] = [
  {
    id: "launch",
    name: "Launch",
    tagline: "One channel, answered 24/7.",
    setup: 1500,
    monthly: 250,
    bestFor: "Owner-run businesses losing calls or messages after hours.",
    includes: [
      "One channel: AI voice receptionist, WhatsApp or website chat",
      "Trained on your services, hours, policies and FAQs",
      "Books appointments into one calendar",
      "Lead summary to email, WhatsApp or Google Sheets",
      "Human handoff rules for anything sensitive",
      "Monitoring, error alerts and support",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    tagline: "Every channel, booked and followed up.",
    setup: 3500,
    monthly: 450,
    bestFor: "Teams with steady enquiry volume who want every lead worked automatically.",
    recommended: true,
    includes: [
      "Up to three channels: voice, WhatsApp and website chat",
      "Booking, reminders and rescheduling to cut no-shows",
      "CRM integration with automatic follow-up sequences",
      "Dashboard and daily summary of leads and bookings",
      "Monthly review of conversations and answer improvements",
      "Monitoring, error alerts and priority support",
    ],
  },
  {
    id: "scale",
    name: "Scale",
    tagline: "A custom system for multi-location teams.",
    setup: null,
    monthly: null,
    bestFor: "Multi-location or high-volume businesses with custom workflows.",
    includes: [
      "Everything in Growth, across locations and teams",
      "Custom integrations and n8n workflows",
      "Social comment and DM auto-replies",
      "Custom dashboards or client portal",
      "Routing rules per location, service or agent",
      "Dedicated build and support priority",
    ],
  },
];

export const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

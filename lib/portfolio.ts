// Portfolio: case studies (/work) and credentials. Single source for the pages and their JSON-LD.
// Rule: only real facts. Every metric must be measured and approved by the owner (and the client, for client work).
// "kind" is shown on the page so a visitor always knows what they are looking at:
//   client    — a paying client's project (needs written permission to name or anonymise)
//   in-house  — a system we built and run in our own business
//   reference — a complete build on one of our demo brands, used to show capability

export type Metric = { value: string; label: string; note?: string };

export type CaseStudy = {
  slug: string;
  kind: "client" | "in-house" | "reference";
  title: string;
  client: string; // name, anonymised label ("A Dubai real estate agency") or our demo brand
  industry: string;
  year: string;
  summary: string;
  visual: { type: "image"; src: string; alt: string; fit?: "cover" | "contain" } | { type: "preview"; demoSlug: string; alt: string };
  challenge: { headline: string; paragraphs: string[] };
  strategy: { headline: string; points: { title: string; text: string }[] };
  execution: { headline: string; steps: string[]; stack: string[] };
  results: { headline: string; metrics: Metric[]; outcomes: string[] };
  feedback?: { quote: string; name: string; role: string }; // real, permissioned quotes only
  demoSlug?: string;
  featured?: boolean;
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "client-hunter-lead-engine",
    kind: "in-house",
    title: "Client Hunter: an AI lead engine that researches and writes every morning",
    client: "Fahd AI Services (our own pipeline)",
    industry: "B2B lead generation",
    year: "2026",
    summary: "A 19-node n8n workflow that finds local businesses, researches each one, writes a personalised email in the local language and queues the best five for sending, every day at 9am.",
    visual: { type: "image", fit: "contain", src: "/demos/client-hunter-workflow.png", alt: "The Client Hunter n8n workflow: 19 nodes from a daily 9am trigger through business search, website research, AI writing, Google Sheets and Gmail" },
    challenge: {
      headline: "Prospecting by hand doesn't scale, and generic outreach doesn't land",
      paragraphs: [
        "Finding the right businesses, checking their websites, finding the owner and writing a message that shows you've done your homework is slow, repetitive work. Done by hand, it's the first task to slip on a busy week.",
        "Mass-mailing tools solve the volume but kill the quality: the same template to everyone, in one language, with no sign anyone looked at the business.",
      ],
    },
    strategy: {
      headline: "Automate the research, keep the quality, cap the volume",
      points: [
        { title: "Research before writing", text: "Every message is built from the business's own homepage and contact/about pages, so it can reference something real." },
        { title: "Write like a local", text: "The AI writes in the language of the city being prospected, not in default English." },
        { title: "Quality over quantity", text: "Only the top five prospects a day are emailed, and every lead is saved to a sheet for review. Sending starts at five a day." },
        { title: "Never contact twice", text: "Existing leads are read first and every batch is filtered and de-duplicated." },
      ],
    },
    execution: {
      headline: "19 nodes, one schedule, zero manual steps",
      steps: [
        "Daily 9am trigger (plus a manual run) loads the config and picks one of 20 target cities.",
        "Reads existing leads from Google Sheets, finds new businesses from maps data, then filters and de-duplicates.",
        "Fetches each website, extracts the homepage and contact/about page, and merges the page data.",
        "Searches for the owner on LinkedIn, then builds and sends a structured request to the AI model.",
        "Builds a sheet row per lead, marks the top five to send, saves everything to Google Sheets and sends through Gmail.",
      ],
      stack: ["n8n", "Google Maps data", "HTTP requests", "OpenAI", "Google Sheets", "Gmail"],
    },
    results: {
      headline: "Prospecting that runs before the working day starts",
      metrics: [
        { value: "19", label: "automated steps per run" },
        { value: "20", label: "target cities in rotation" },
        { value: "12", label: "businesses researched per run" },
        { value: "5", label: "personalised emails a day, by design" },
      ],
      outcomes: [
        "Research, writing and logging happen with no manual work.",
        "Every lead and message is kept in a reviewable Google Sheet.",
        "The same pattern is what we build for clients who need a steady prospect list.",
      ],
    },
    demoSlug: "client-hunter",
    featured: true,
  },
  {
    slug: "real-estate-ai-front-desk",
    kind: "reference",
    title: "A 24/7 AI front desk for a real estate agency: voice and WhatsApp",
    client: "Skyline Properties (our Dubai real estate demo brand)",
    industry: "Real estate",
    year: "2026",
    summary: "A voice receptionist and a WhatsApp agent that answer every enquiry, qualify buyers on budget, area and timeline, book viewings and alert the sales team.",
    visual: { type: "preview", demoSlug: "skyline-voice-receptionist", alt: "Skyline Properties AI voice receptionist interface" },
    challenge: {
      headline: "The agent who answers first usually wins the client",
      paragraphs: [
        "Buyers browse in the evenings and at weekends, exactly when agencies are least staffed. Calls go to voicemail and WhatsApp messages wait until morning.",
        "Even in office hours, agents repeat the same answers about price, payment plans and availability, while serious buyers wait in the queue behind casual ones.",
      ],
    },
    strategy: {
      headline: "One front desk, two channels, the same qualification",
      points: [
        { title: "Answer on the buyer's channel", text: "A phone agent for callers and a WhatsApp agent for messages, both answering from the same listings knowledge." },
        { title: "Qualify consistently", text: "Every enquiry captures budget, area, property type and timeline in the same structured format." },
        { title: "Hand over hot leads fast", text: "Qualified buyers trigger an instant alert to the sales team with a clean summary." },
        { title: "Never guess", text: "Questions outside the approved information are passed to a human instead of answered." },
      ],
    },
    execution: {
      headline: "Built on production tools, end to end",
      steps: [
        "Designed the qualification flow and next step for buyers, sellers and tenants.",
        "Built the voice agent (Vapi) with a natural voice, a script and listing knowledge.",
        "Built the WhatsApp agent on the WhatsApp Business API with a listings knowledge base (Pinecone).",
        "Connected both to n8n workflows that save leads to Google Sheets and alert the team on Slack and Gmail.",
      ],
      stack: ["Vapi", "WhatsApp Business API", "n8n", "Pinecone", "Google Sheets", "Slack", "Gmail"],
    },
    results: {
      headline: "A complete, testable front desk",
      metrics: [],
      outcomes: [
        "Both agents are live as public demos you can try on this site.",
        "This is the blueprint behind our AI Front Desk plans and the real estate solution pages.",
        "Client results from this pattern will be published here as clients approve them.",
      ],
    },
    demoSlug: "skyline-voice-receptionist",
    featured: true,
  },
  {
    slug: "ai-enabled-websites",
    kind: "reference",
    title: "Three websites that book, answer and capture leads, not just inform",
    client: "Northbrook Properties, Aurelle Aesthetics, Noor Skin Studio (our demo brands)",
    industry: "Real estate & aesthetics clinics",
    year: "2026",
    summary: "A real estate portal and two clinic websites, each designed around one job: turning a visitor into a booking or a qualified lead, with AI built in.",
    visual: { type: "image", src: "/demos/sites/aurelle.jpg", alt: "Aurelle Aesthetics website: luxury skin clinic homepage" },
    challenge: {
      headline: "Most small-business websites are brochures",
      paragraphs: [
        "They look fine, but they can't answer a question at 11pm, show a real price, or take a booking, so visitors leave to message a competitor who can.",
      ],
    },
    strategy: {
      headline: "Design every page around the next action",
      points: [
        { title: "A distinct brand per business", text: "An animated dusk-skyline portal, a luxury 'living serum' clinic and an editorial dermatology studio: no shared template." },
        { title: "Let visitors self-serve", text: "Property search with currency and area switching, an instalment calculator, priced treatment menus and a skin-concern quiz." },
        { title: "AI on every site", text: "An AI agent or concierge answers questions and captures the lead, backed by an admin or CRM dashboard." },
      ],
    },
    execution: {
      headline: "Hand-built, responsive and fast",
      steps: [
        "Northbrook: search by city, type, beds and budget; currency and area-unit switcher; instalment calculator; AI agent 'Nora' with an admin dashboard.",
        "Aurelle: canvas hero, bento treatment grid, priced menu with currency switch, 4-step guided booking, AI concierge 'Aria' with a CRM dashboard.",
        "Noor: editorial serif design, filterable treatment and price menu, skin-concern finder quiz, doctor profiles and an appointment request form.",
      ],
      stack: ["Responsive HTML/CSS/JS", "Canvas animation", "AI chat", "Booking flows", "SEO"],
    },
    results: {
      headline: "Three complete sites you can open today",
      metrics: [],
      outcomes: [
        "All three are live in our demo gallery.",
        "Each shows a different visual identity, built from scratch.",
      ],
    },
    demoSlug: "web-design-showcase",
  },
  {
    slug: "fahd-ai-services-platform",
    kind: "in-house",
    title: "Our own platform: a marketing site, AI assistant and admin in one secure system",
    client: "Fahd AI Services",
    industry: "Professional services",
    year: "2026",
    summary: "The site you're on: a Next.js platform with 13 interactive demos, an AI assistant that captures leads only with consent, and a secure admin for leads, bookings and analytics.",
    visual: { type: "preview", demoSlug: "web-app-admin", alt: "Admin dashboard with KPIs, CRM sheet and conversation history" },
    challenge: {
      headline: "Prove it, don't claim it",
      paragraphs: [
        "Buyers of AI automation have heard every promise. We needed a site that lets them experience the systems before they buy, and that runs on the same standards we sell: secure, measured and honest.",
      ],
    },
    strategy: {
      headline: "Make the website itself the product demo",
      points: [
        { title: "Interactive proof", text: "Thirteen working demos with synthetic data, from voice receptionists to CRM pipelines." },
        { title: "An AI assistant with guardrails", text: "It states only approved facts, never invents prices or results, and asks permission before saving any details." },
        { title: "Security by default", text: "Row-level security on every table; all public writes go through validated, rate-limited server routes." },
        { title: "Privacy-first measurement", text: "First-party analytics that count only visitors who allow it." },
      ],
    },
    execution: {
      headline: "A full-stack build, owned end to end",
      steps: [
        "Next.js App Router site with SEO landing pages, a blog and a design system.",
        "Supabase Postgres with row-level security, a seeded catalogue and an admin allow-list.",
        "Gemini-powered assistant that can save leads, booking requests and orders after explicit consent.",
        "Admin: dashboard, leads, inquiries and bookings, orders, services, demos, analytics and settings.",
        "n8n webhook notifications for every new lead.",
      ],
      stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Google Gemini", "n8n", "Vercel"],
    },
    results: {
      headline: "A platform that sells by showing",
      metrics: [
        { value: "13", label: "interactive demos" },
        { value: "10", label: "solution landing pages" },
        { value: "8", label: "admin modules" },
      ],
      outcomes: [
        "Every enquiry is saved with a reference number and only confirmed after a real save.",
        "The owner edits services and demos without touching code.",
      ],
    },
    demoSlug: "web-app-admin",
  },
];

// Third-party recognition. Add ONLY items you can link to or show a certificate for; empty lists stay hidden.
export const CREDENTIALS: {
  awards: { title: string; issuer: string; year: string; href?: string }[];
  certifications: { title: string; issuer: string; year: string; href?: string }[];
  media: { outlet: string; title: string; date: string; href: string }[];
} = { awards: [], certifications: [], media: [] };

export const KIND_LABEL: Record<CaseStudy["kind"], string> = {
  client: "Client project",
  "in-house": "In-house system",
  reference: "Reference build",
};

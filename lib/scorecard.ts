// Lead Response Scorecard (lead magnet). Twelve checks a service business can answer in two minutes;
// every unchecked item maps to a practical fix and the page that explains our version of it.
// Rule: no invented statistics here. These are criteria and fixes, not benchmarks.

export type Check = { id: string; area: "Answer" | "Book" | "Follow up" | "Measure"; text: string; fix: string; href: string; link: string };

export const CHECKS: Check[] = [
  { id: "calls", area: "Answer", text: "Every call is answered live, including evenings, weekends and when the team is busy.", fix: "Route overflow and after-hours calls to an AI voice receptionist that answers from your approved information and books or takes details.", href: "/solutions/ai-voice-receptionist-real-estate", link: "How an AI voice receptionist works" },
  { id: "messages", area: "Answer", text: "WhatsApp and social DMs get a useful reply within five minutes, at any hour.", fix: "Connect WhatsApp and DMs to an AI agent that replies instantly, qualifies the enquiry and hands over to a person when needed.", href: "/solutions/whatsapp-chatbot-real-estate", link: "WhatsApp AI agent" },
  { id: "website", area: "Answer", text: "Website visitors can get answers without waiting for office hours.", fix: "Add website chat trained on your services, prices you publish and policies, with lead capture built in.", href: "/solutions/website-with-ai-chatbot", link: "Websites with AI chat" },
  { id: "missed", area: "Answer", text: "A missed call automatically triggers a text or WhatsApp back within a minute.", fix: "Set up a missed-call text-back workflow so nobody who called is left without a reply.", href: "/ai-front-desk", link: "AI Front Desk" },
  { id: "selfbook", area: "Book", text: "Customers can book a real free slot themselves, without back-and-forth.", fix: "Connect booking to your live calendar so customers (or your AI agent) only ever offer real free slots.", href: "/demos/appointment-booking", link: "Try the booking demo" },
  { id: "reminders", area: "Book", text: "Booked customers get automatic reminders with an easy way to confirm or reschedule.", fix: "Send automatic reminders before each appointment with a one-tap confirm or reschedule option.", href: "/solutions/ai-receptionist-dental-clinic", link: "Reminders that reduce no-shows" },
  { id: "urgent", area: "Book", text: "Urgent or high-value enquiries reach a person immediately.", fix: "Define handoff rules (keywords, value, urgency) that alert the right person instantly with the full conversation.", href: "/solutions/ai-answering-service-hvac", link: "Emergency routing example" },
  { id: "onelist", area: "Follow up", text: "Every enquiry lands in one place (CRM or sheet), whatever channel it came from.", fix: "Pipe every channel into one CRM or sheet automatically, with source, summary and contact details.", href: "/solutions/crm-automation-small-business", link: "CRM automation" },
  { id: "owner", area: "Follow up", text: "Every lead has an owner and a clear next step.", fix: "Auto-assign new leads by service or location and create the next task the moment they arrive.", href: "/demos/lead-crm-automation", link: "Try the CRM demo" },
  { id: "followups", area: "Follow up", text: "Leads who don't book get at least three polite follow-ups.", fix: "Add timed follow-up sequences on WhatsApp or email that stop as soon as the lead replies or opts out.", href: "/solutions/crm-automation-small-business", link: "Automatic follow-ups" },
  { id: "speed", area: "Measure", text: "You know your average first-response time for this month.", fix: "Log the first reply time on every enquiry and send yourself a daily or weekly summary.", href: "/demos/analytics-dashboard", link: "Try the dashboard demo" },
  { id: "repeat", area: "Measure", text: "Your team spends under an hour a day answering the same questions.", fix: "List your top 20 repeated questions; an AI agent can answer them consistently from your approved wording.", href: "/blog/lead-response-automation-revenue", link: "Read: lead response automation" },
];

export const band = (score: number) =>
  score >= 10
    ? { label: "Strong", tone: "text-success", text: "You're ahead of most. Close the remaining gaps and automate what still depends on someone being free." }
    : score >= 6
      ? { label: "Leaking", tone: "text-warning", text: "The basics are there, but enquiries are slipping through at predictable moments: after hours, busy periods and follow-ups." }
      : { label: "Losing customers", tone: "text-danger", text: "Too much depends on someone being free to answer. These gaps are where competitors are winning your customers." };

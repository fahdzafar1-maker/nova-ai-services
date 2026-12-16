import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { SITE } from "@/lib/site";
import { Spotlight } from "@/components/Spotlight";

// Self-hosted fonts (next/font downloads Google fonts at build time; visitors never request Google).
// Sora = display, Geist = body/UI, Instrument Serif italic = accent words, Geist Mono = data & labels.
const display = localFont({ src: "./fonts/sora.woff2", variable: "--font-display", weight: "100 800", display: "swap" });
const body = Geist({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name} — AI Agents, Automation & Custom Software`, template: `%s · ${SITE.name}` },
  description: SITE.description,
  applicationName: SITE.name,
  keywords: ["AI automation", "n8n developer", "AI agents", "AI voice receptionist", "WhatsApp chatbot", "web development", "custom software", "CRM automation"],
  openGraph: { type: "website", siteName: SITE.name, title: `${SITE.name} — ${SITE.tagline}`, description: SITE.description, url: SITE.url, images: [{ url: "/og.png", width: 1200, height: 630, alt: SITE.name }] },
  twitter: { card: "summary_large_image", title: `${SITE.name} — ${SITE.tagline}`, description: SITE.description, images: ["/og.png"] },
  icons: { icon: "/icon.svg" },
  alternates: { canonical: "/" },
  // Meta Business Manager domain verification for fahdaiservices.com ("Fahd AI Services" portfolio).
  other: { "facebook-domain-verification": "u6lp1a1d9yuhepr5euvox956bkrv7a" },
};

export const viewport: Viewport = { themeColor: "#040814", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${display.variable} ${body.variable} ${serif.variable} ${mono.variable}`}>
      <head><script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} /></head>
      <body className="min-h-screen font-sans">{children}<Spotlight /></body>
    </html>
  );
}

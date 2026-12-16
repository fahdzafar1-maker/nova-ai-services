import type { Config } from "tailwindcss";

// Visual identity "Midnight & Platinum" — see docs/DESIGN_SYSTEM.md.
// Colour roles: night = surfaces, silver = text, electric = action, cyan = live/AI signal,
// champagne = premium & trust marks (use sparingly), plus semantic success/warning/danger.
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        night: { 950: "#040814", 900: "#070D1D", 800: "#0B1428", 700: "#111D38", 600: "#1A2A4D" },
        electric: { DEFAULT: "#3D8BFF", 300: "#9CC2FF", 400: "#6AA6FF", 600: "#2266E0" },
        cyan: { DEFAULT: "#4FD8F7", 300: "#9BEBFB" },
        silver: { DEFAULT: "#C6CFDD", 400: "#8E9AB0", 600: "#7A879E" },
        champagne: { DEFAULT: "#D9BF8C", 300: "#EBDDBF", 600: "#A88B57" },
        success: "#34D399",
        warning: "#FBBF24",
        danger: "#FB7185",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      fontSize: {
        // Display scale (1.25 ratio, fluid at the top end)
        "display-xl": ["clamp(2.75rem, 1.6rem + 4.2vw, 4.5rem)", { lineHeight: "1.02", letterSpacing: "-0.035em" }],
        "display-lg": ["clamp(2.25rem, 1.5rem + 2.8vw, 3.5rem)", { lineHeight: "1.06", letterSpacing: "-0.03em" }],
        "display-md": ["clamp(1.875rem, 1.4rem + 1.6vw, 2.75rem)", { lineHeight: "1.1", letterSpacing: "-0.025em" }],
      },
      boxShadow: {
        glow: "0 0 32px -10px rgba(61,139,255,.55)",
        card: "inset 0 1px 0 rgba(255,255,255,.05), 0 1px 2px rgba(0,0,0,.4), 0 24px 48px -28px rgba(0,0,0,.85)",
        lift: "inset 0 1px 0 rgba(255,255,255,.07), 0 2px 4px rgba(0,0,0,.4), 0 32px 64px -28px rgba(0,0,0,.9), 0 0 0 1px rgba(61,139,255,.18)",
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(.22,1,.36,1)",
        spring: "cubic-bezier(.34,1.56,.64,1)",
      },
      transitionDuration: { 250: "250ms", 400: "400ms", 700: "700ms" },
      keyframes: {
        float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-10px)" } },
        pulseRing: { "0%": { transform: "scale(.9)", opacity: ".7" }, "100%": { transform: "scale(1.6)", opacity: "0" } },
        dash: { to: { strokeDashoffset: "0" } },
        shimmer: { "0%": { backgroundPosition: "-200% 0" }, "100%": { backgroundPosition: "200% 0" } },
        livePulse: { "0%,100%": { opacity: "1" }, "50%": { opacity: ".35" } },
        chatIn: { "0%": { opacity: "0", transform: "translateY(24px) scale(.96)" }, "100%": { opacity: "1", transform: "none" } },
        typing: { "0%,100%": { opacity: ".3", transform: "translateY(0)" }, "50%": { opacity: "1", transform: "translateY(-3px)" } },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        pulseRing: "pulseRing 2.2s ease-out infinite",
        shimmer: "shimmer 3s linear infinite",
        live: "livePulse 1.8s ease-in-out infinite",
        "chat-in": "chatIn .22s cubic-bezier(.22,1,.36,1)",
        typing: "typing .9s ease-in-out infinite",
      },
    },
  },
  plugins: [],
} satisfies Config;

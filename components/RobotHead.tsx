// Static robot head for the chat launcher. Kept separate from Robot.tsx so the launcher (on every page)
// does not pull the animation library into the global bundle.
export function RobotHead({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="rh-shell" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#F4F8FF" /><stop offset="1" stopColor="#8EA0BD" /></linearGradient>
      </defs>
      <line x1="32" y1="4" x2="32" y2="12" stroke="#C9D4E5" strokeWidth="2" />
      <circle cx="32" cy="5" r="3" fill="#3DD8FF" />
      <rect x="8" y="12" width="48" height="40" rx="16" fill="url(#rh-shell)" />
      <rect x="13" y="20" width="38" height="24" rx="11" fill="#040D22" />
      <rect x="20" y="27" width="8" height="7" rx="3.5" fill="#3DD8FF" />
      <rect x="36" y="27" width="8" height="7" rx="3.5" fill="#3DD8FF" />
    </svg>
  );
}

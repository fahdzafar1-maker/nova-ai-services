export function SectionHeading({ eyebrow, title, intro, center = false }: { eyebrow: string; title: React.ReactNode; intro?: string; center?: boolean }) {
  return (
    <div className={`max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="h-display mt-4 text-display-md">{title}</h2>
      {intro && <p className="lede mt-5">{intro}</p>}
    </div>
  );
}

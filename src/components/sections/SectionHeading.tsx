export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
}) {
  return (
    <div className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow && <span className="divider-green">{eyebrow}</span>}
      <h2
        className="font-display text-4xl md:text-5xl text-maroon mt-5 leading-tight"
        dangerouslySetInnerHTML={{ __html: title }}
      />
      {subtitle && <p className="text-foreground/65 mt-4">{subtitle}</p>}
    </div>
  );
}

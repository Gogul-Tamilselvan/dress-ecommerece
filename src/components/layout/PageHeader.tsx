export function PageHeader({
  eyebrow,
  title,
  subtitle,
  image,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  image: string;
}) {
  return (
    <section className="relative">
      <div className="relative h-[52vh] min-h-[420px] overflow-hidden">
        <img src={image} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-foreground/45" />
        <div className="relative h-full flex flex-col items-center justify-center text-center text-primary-foreground px-6">
          <span className="text-[11px] tracking-[0.4em] uppercase text-green">{eyebrow}</span>
          <h1
            className="font-display text-5xl md:text-7xl mt-5 leading-[1] max-w-3xl"
            dangerouslySetInnerHTML={{ __html: title }}
          />
          {subtitle && <p className="mt-5 max-w-xl text-primary-foreground/80">{subtitle}</p>}
        </div>
      </div>
    </section>
  );
}

import festive from "@/assets/festive-banner.jpg";
import { Link } from "@tanstack/react-router";

export function FestiveBanner() {
  return (
    <section className="py-24 bg-ivory">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="relative overflow-hidden rounded-sm min-h-[480px] grid lg:grid-cols-2">
          <img
            src={festive}
            alt="Festive collection — Indian women in coordinated ethnic wear"
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/70 via-foreground/40 to-transparent lg:from-foreground/55" />
          <div className="relative z-10 p-10 lg:p-16 flex flex-col justify-center text-primary-foreground max-w-xl">
            <span className="text-[11px] tracking-[0.4em] uppercase text-gold">Diwali · Pongal · Wedding Season</span>
            <h2 className="font-display text-5xl md:text-6xl mt-5 leading-[1]">
              Festive Collection
              <span className="block italic text-gold">Flat 30% Off</span>
            </h2>
            <p className="mt-5 text-primary-foreground/80 max-w-md">
              From temple silks to sequin gowns — the entire festive edit, hand-curated for your celebrations.
              Limited weaves, limitless grace.
            </p>
            <div className="flex flex-wrap gap-3 mt-8">
              <Link
                to="/wedding"
                className="bg-gold text-foreground px-7 py-4 text-[11px] tracking-[0.32em] uppercase hover:bg-ivory transition-colors rounded-sm"
              >
                Shop The Edit
              </Link>
              <span className="border border-gold/60 text-gold px-7 py-4 text-[11px] tracking-[0.32em] uppercase rounded-sm">
                Code: UTSAV30
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
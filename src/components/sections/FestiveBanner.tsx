import festive from "@/assets/festive-banner.jpg";
import { Link } from "@tanstack/react-router";

export function FestiveBanner() {
  return (
    <section className="relative min-h-[480px] flex items-center overflow-hidden my-12 lg:my-20">
      <img
        src={festive}
        alt="Festive collection — Indian women in coordinated ethnic wear"
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover object-[center_35%]"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
      
      <div className="relative z-10 w-full mx-auto max-w-[1400px] px-6 lg:px-10 py-16 text-white">
        <div className="max-w-xl">
          <span className="text-[11px] tracking-[0.4em] uppercase text-green">Diwali · Pongal · Wedding Season</span>
          <h2 className="font-display text-5xl md:text-6xl mt-5 leading-[1]">
            Festive Collection
            <span className="block text-green">Flat 30% Off</span>
          </h2>
          <p className="mt-5 text-white/80 max-w-md">
            From temple silks to sequin gowns — the entire festive edit, hand-curated for your celebrations.
            Limited weaves, limitless grace.
          </p>
          <div className="flex flex-wrap gap-3 mt-8">
            <Link
              to="/wedding"
              className="bg-green text-white px-7 py-4 text-[11px] tracking-[0.32em] uppercase hover:bg-white hover:text-green transition-colors rounded-sm"
            >
              Shop The Edit
            </Link>
            <span className="border border-white/40 text-white px-7 py-4 text-[11px] tracking-[0.32em] uppercase rounded-sm">
              Code: UTSAV30
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

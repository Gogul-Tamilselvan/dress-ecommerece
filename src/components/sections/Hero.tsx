import { Link } from "@tanstack/react-router";
import heroImg from "@/assets/hero-main.jpg";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <div className="relative">
      <section className="relative min-h-[85vh] flex items-center bg-black overflow-hidden">
        <img
          src={heroImg}
          alt="Aarambh 2026 Couture"
          className="absolute inset-0 w-full h-full object-cover object-[center_35%] opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
        
        <div className="relative z-10 w-full mx-auto max-w-[1400px] px-6 lg:px-10 py-20">
          <div className="max-w-2xl">
            <span className="divider-green text-ivory">The 2026 Edit</span>
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl text-white mt-6 leading-[0.95]">
              Timeless Indian
              <span className="block text-white/90 mt-1">Elegance,</span>
              <span className="block text-green mt-1">Re-woven.</span>
            </h1>
            <p className="text-white/80 mt-6 max-w-md leading-relaxed text-lg">
              A cinematic celebration of Tamil Nadu's silk heritage — Kanchipuram weaves,
              temple borders, and modern festive silhouettes, hand-finished in our Chennai atelier.
            </p>
            <div className="flex flex-wrap gap-4 mt-9">
              <Link
                to="/sarees"
                className="group inline-flex items-center gap-3 bg-green text-primary-foreground px-8 py-4 text-[11px] tracking-[0.32em] uppercase rounded-sm hover:bg-white hover:text-green transition-colors"
              >
                Shop Collection
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/sarees"
                className="inline-flex items-center gap-3 border border-white/40 text-white px-8 py-4 text-[11px] tracking-[0.32em] uppercase rounded-sm hover:bg-white hover:text-black transition-colors"
              >
                Explore Sarees
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-white/20 max-w-md">
              {[
                ["40+", "Yrs Heritage"],
                ["120k", "Brides Dressed"],
                ["1986", "Est. Chennai"],
              ].map(([n, l]) => (
                <div key={l}>
                  <div className="font-display text-3xl text-white">{n}</div>
                  <div className="text-[10px] tracking-[0.28em] uppercase text-white/60 mt-1">{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* floating badge */}
        <div className="hidden md:flex absolute right-10 top-10 lg:right-20 lg:top-20 bg-ivory rounded-full shadow-luxe w-32 h-32 items-center justify-center text-center p-4 rotate-6 z-10">
          <div>
            <p className="font-display text-3xl text-maroon leading-none">30%</p>
            <p className="text-[9px] tracking-[0.28em] uppercase text-green mt-1">Festive Off</p>
          </div>
        </div>
      </section>

      {/* marquee */}
      <div className="border-y border-maroon/15 bg-sand overflow-hidden py-4">
        <div className="flex gap-12 animate-marquee whitespace-nowrap">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="flex gap-12 shrink-0 text-[11px] tracking-[0.4em] uppercase text-maroon/70">
              {["Kanchipuram Silk", "·", "Bridal Couture", "·", "Temple Sarees", "·", "Designer Salwars", "·", "Pure Zari", "·", "Hand Woven", "·", "Tamil Nadu Heritage", "·"].map((t, j) => (
                <span key={j}>{t}</span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

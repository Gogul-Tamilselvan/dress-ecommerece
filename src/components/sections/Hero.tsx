import { Link } from "@tanstack/react-router";
import heroImg from "@/assets/hero-main.jpg";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative bg-ivory">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 pt-10 pb-12 lg:py-16">
        <div className="grid lg:grid-cols-12 gap-10 items-stretch">
          {/* left text */}
          <div className="lg:col-span-5 flex flex-col justify-center order-2 lg:order-1">
            <span className="divider-gold">The 2026 Edit</span>
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl text-maroon mt-6 leading-[0.95]">
              Timeless Indian
              <span className="block italic text-foreground/90 mt-1">Elegance,</span>
              <span className="block text-gold mt-1">Re-woven.</span>
            </h1>
            <p className="text-foreground/70 mt-6 max-w-md leading-relaxed">
              A cinematic celebration of Tamil Nadu's silk heritage — Kanchipuram weaves,
              temple borders, and modern festive silhouettes, hand-finished in our Chennai atelier.
            </p>
            <div className="flex flex-wrap gap-3 mt-9">
              <Link
                to="/sarees"
                className="group inline-flex items-center gap-3 bg-maroon text-primary-foreground px-7 py-4 text-[11px] tracking-[0.32em] uppercase rounded-sm hover:bg-foreground transition-colors"
              >
                Shop Collection
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/sarees"
                className="inline-flex items-center gap-3 border border-maroon/40 text-maroon px-7 py-4 text-[11px] tracking-[0.32em] uppercase rounded-sm hover:bg-maroon hover:text-primary-foreground transition-colors"
              >
                Explore Sarees
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-maroon/15 max-w-md">
              {[
                ["40+", "Yrs Heritage"],
                ["120k", "Brides Dressed"],
                ["1986", "Est. Chennai"],
              ].map(([n, l]) => (
                <div key={l}>
                  <div className="font-display text-3xl text-maroon">{n}</div>
                  <div className="text-[10px] tracking-[0.28em] uppercase text-foreground/60 mt-1">{l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* right image */}
          <div className="lg:col-span-7 order-1 lg:order-2 relative">
            <div className="relative aspect-[5/6] lg:aspect-[4/5] overflow-hidden rounded-sm shadow-luxe">
              <img
                src={heroImg}
                alt="Aarambh 2026 Couture — model in Kanchipuram silk saree"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 gradient-fade-bottom" />
              <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end text-primary-foreground">
                <div>
                  <p className="text-[10px] tracking-[0.32em] uppercase text-gold">Featured</p>
                  <p className="font-display text-2xl mt-1">Meenakshi Drape · Maroon</p>
                </div>
                <span className="font-serif text-lg">₹ 18,999</span>
              </div>
            </div>

            {/* floating badge */}
            <div className="hidden md:flex absolute -left-6 top-10 bg-ivory rounded-full shadow-luxe w-32 h-32 items-center justify-center text-center p-4 -rotate-6">
              <div>
                <p className="font-display text-3xl text-maroon leading-none">30%</p>
                <p className="text-[9px] tracking-[0.28em] uppercase text-gold mt-1">Festive Off</p>
              </div>
            </div>
          </div>
        </div>
      </div>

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
    </section>
  );
}
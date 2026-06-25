import { Link } from "@tanstack/react-router";
import sequins from "@/assets/collection-sequins.jpg";
import temple from "@/assets/collection-temple.jpg";
import reception from "@/assets/collection-reception.jpg";
import bridal from "@/assets/bridal-banner.jpg";
import { SectionHeading } from "./SectionHeading";

const collections = [
  { name: "Bridal Couture", line: "Heirloom reds & ivory", img: bridal, to: "/bridal", span: "lg:col-span-7 lg:row-span-2 aspect-[4/5] lg:aspect-auto" },
  { name: "Sequin Gowns", line: "Cinematic evenings", img: sequins, to: "/party-wear", span: "lg:col-span-5 aspect-[5/4]" },
  { name: "Temple Sarees", line: "Kanchi heritage", img: temple, to: "/sarees", span: "lg:col-span-5 aspect-[5/4]" },
  { name: "Reception Wear", line: "Soft pastel romance", img: reception, to: "/wedding", span: "lg:col-span-12 aspect-[16/7]" },
];

export function NewCollections() {
  return (
    <section className="py-24 bg-sand">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <SectionHeading
          eyebrow="The Collections"
          title="Four worlds, <em class='not-italic text-green'>one</em> couture house"
        />
        <div className="mt-14 grid lg:grid-cols-12 gap-5">
          {collections.map((c) => (
            <Link
              key={c.name}
              to={c.to}
              className={`group relative overflow-hidden rounded-sm block ${c.span}`}
            >
              <img
                src={c.img}
                alt={c.name}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-[1200ms] group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/10 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-primary-foreground">
                <p className="text-[10px] tracking-[0.32em] uppercase text-green">{c.line}</p>
                <h3 className="font-display text-3xl md:text-4xl mt-2">{c.name}</h3>
                <span className="inline-block mt-3 text-[11px] tracking-[0.32em] uppercase border-b border-green pb-1 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all">
                  Discover →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

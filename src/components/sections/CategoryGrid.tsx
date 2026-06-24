import { Link } from "@tanstack/react-router";
import { SectionHeading } from "./SectionHeading";

import sareeImg from "@/assets/product-saree-1.jpg";
import cottonImg from "@/assets/product-cotton-1.jpg";
import bridalImg from "@/assets/bridal-banner.jpg";
import salwarImg from "@/assets/product-salwar-1.jpg";
import gownImg from "@/assets/product-gown-1.jpg";
import kurtiImg from "@/assets/product-kurti-1.jpg";
import halfSareeImg from "@/assets/product-halfsaree-1.jpg";
import indoImg from "@/assets/product-indowestern-1.jpg";

const cats = [
  { name: "Kanchipuram Sarees", img: sareeImg, to: "/sarees" },
  { name: "Cotton Sarees", img: cottonImg, to: "/sarees" },
  { name: "Bridal Sarees", img: bridalImg, to: "/bridal" },
  { name: "Designer Salwars", img: salwarImg, to: "/salwars" },
  { name: "Party Wear Gowns", img: gownImg, to: "/party-wear" },
  { name: "Kurti Collections", img: kurtiImg, to: "/new-arrivals" },
  { name: "Half Sarees", img: halfSareeImg, to: "/sarees" },
  { name: "Indo-Western Wear", img: indoImg, to: "/new-arrivals" },
] as const;

export function CategoryGrid() {
  return (
    <section className="py-24 bg-ivory">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <SectionHeading
          eyebrow="Shop by Edit"
          title="Eight ways to drape <em class='not-italic text-green'>Aarambh</em>"
          subtitle="From the heirloom Kanchipuram to the contemporary indo-western — every silhouette is hand-finished."
        />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mt-14">
          {cats.map((c) => (
            <Link key={c.name} to={c.to} className="group block">
              <div className="relative aspect-[3/4] overflow-hidden rounded-sm bg-sand">
                <img
                  src={c.img}
                  alt={c.name}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1100ms] group-hover:scale-105"
                />
                <div className="absolute inset-0 gradient-fade-bottom" />
                <div className="absolute bottom-4 left-4 right-4 text-primary-foreground">
                  <p className="font-serif text-lg leading-tight">{c.name}</p>
                  <p className="text-[10px] tracking-[0.3em] uppercase text-green mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    Explore →
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

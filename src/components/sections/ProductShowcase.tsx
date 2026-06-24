import { useState } from "react";
import { products } from "@/data/products";
import { ProductCard } from "@/components/product/ProductCard";
import { SectionHeading } from "./SectionHeading";
import { Link } from "@tanstack/react-router";

const tabs = ["All", "Sarees", "Bridal", "Party Wear", "Kurti"] as const;

export function ProductShowcase() {
  const [tab, setTab] = useState<(typeof tabs)[number]>("All");

  const filtered = products
    .filter((p) => {
      if (tab === "All") return true;
      if (tab === "Sarees")
        return p.category.includes("Saree") && !p.category.includes("Bridal");
      if (tab === "Bridal")
        return p.category === "Bridal Sarees" || p.category === "Lehengas";
      if (tab === "Party Wear")
        return p.category === "Party Wear Gowns" || p.category === "Indo-Western Wear";
      if (tab === "Kurti")
        return p.category === "Kurti Collections" || p.category === "Designer Salwars";
      return true;
    })
    .slice(0, 8);

  return (
    <section className="py-24 bg-sand">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <SectionHeading
            align="left"
            eyebrow="Shop New Releases"
            title="The Atelier's <em class='not-italic text-green'>weekly</em> arrivals"
          />
          <div className="flex flex-wrap gap-2">
            {tabs.map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`text-[11px] tracking-[0.28em] uppercase px-4 py-2.5 rounded-sm border transition-colors ${
                  tab === t
                    ? "bg-maroon text-primary-foreground border-maroon"
                    : "bg-transparent text-foreground/70 border-maroon/20 hover:border-maroon/60"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mt-12">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>

        <div className="text-center mt-14">
          <Link
            to="/new-arrivals"
            className="inline-flex items-center gap-3 border border-maroon text-maroon px-8 py-4 text-[11px] tracking-[0.32em] uppercase hover:bg-maroon hover:text-primary-foreground rounded-sm transition-colors"
          >
            View All Arrivals
          </Link>
        </div>
      </div>
    </section>
  );
}

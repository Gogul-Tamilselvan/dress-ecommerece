import { useMemo, useState } from "react";
import { products, type Product } from "@/data/products";
import { ProductCard } from "@/components/product/ProductCard";
import { SlidersHorizontal } from "lucide-react";

export function ProductListing({
  filter,
  title,
}: {
  filter: (p: Product) => boolean;
  title: string;
}) {
  const filtered = useMemo(() => products.filter(filter), [filter]);
  const [sort, setSort] = useState("featured");

  const sorted = useMemo(() => {
    const arr = [...filtered];
    if (sort === "price-asc") arr.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") arr.sort((a, b) => b.price - a.price);
    if (sort === "rating") arr.sort((a, b) => b.rating - a.rating);
    return arr;
  }, [filtered, sort]);

  return (
    <section className="py-20 bg-ivory">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="flex items-center justify-between border-b border-maroon/15 pb-5 mb-10">
          <p className="text-sm text-foreground/70">
            <span className="text-maroon font-medium">{sorted.length}</span> pieces in {title}
          </p>
          <div className="flex items-center gap-4">
            <button className="hidden md:inline-flex items-center gap-2 text-[11px] tracking-[0.28em] uppercase text-foreground/70 hover:text-maroon">
              <SlidersHorizontal size={14} /> Filter
            </button>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="bg-transparent text-[11px] tracking-[0.22em] uppercase border border-maroon/20 px-3 py-2 rounded-sm text-foreground/80 focus:outline-none focus:border-maroon"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price · Low to High</option>
              <option value="price-desc">Price · High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        {sorted.length === 0 ? (
          <p className="text-center py-20 text-foreground/60">No pieces in this edit yet.</p>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {sorted.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
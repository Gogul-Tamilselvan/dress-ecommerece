import { Heart, Eye, ShoppingBag, Star } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { type Product, formatINR } from "@/data/products";
import { useCart } from "@/store/cart";
import { toast } from "sonner";

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  function handleAddToCart(e: React.MouseEvent) {
    e.preventDefault();
    addItem(product);
    toast.success(`${product.name} added to cart`);
  }

  return (
    <article className="group">
      <Link to="/product/$id" params={{ id: product.id }} className="block">
        <div className="relative overflow-hidden bg-sand rounded-sm aspect-[4/5]">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1100ms] group-hover:scale-[1.06]"
          />

          {product.badge && (
            <span
              className={`absolute top-3 left-3 text-[10px] tracking-[0.28em] uppercase px-2.5 py-1 rounded-sm backdrop-blur ${
                product.badge === "Sale"
                  ? "bg-maroon text-primary-foreground"
                  : product.badge === "New"
                  ? "bg-ivory text-maroon"
                  : "bg-gold text-foreground"
              }`}
            >
              {product.badge}
            </span>
          )}
          {discount > 0 && (
            <span className="absolute top-3 right-3 text-[10px] tracking-[0.18em] uppercase bg-ivory/90 text-maroon px-2 py-1 rounded-sm">
              −{discount}%
            </span>
          )}

          <button
            aria-label="Wishlist"
            onClick={(e) => { e.preventDefault(); toast.success("Added to wishlist"); }}
            className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-ivory/90 backdrop-blur flex items-center justify-center text-maroon shadow-soft opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <Heart size={15} />
          </button>

          <div className="absolute inset-x-3 bottom-3 flex gap-2 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
            <button
              onClick={handleAddToCart}
              className="flex-1 bg-maroon text-primary-foreground text-[11px] tracking-[0.28em] uppercase py-3 flex items-center justify-center gap-2 hover:bg-foreground transition-colors rounded-sm"
            >
              <ShoppingBag size={13} /> Add
            </button>
            <Link
              to="/product/$id"
              params={{ id: product.id }}
              aria-label="Quick view"
              className="w-11 bg-ivory text-maroon flex items-center justify-center rounded-sm"
              onClick={(e) => e.stopPropagation()}
            >
              <Eye size={15} />
            </Link>
          </div>
        </div>

        <div className="pt-4 px-1">
          <p className="text-[10px] tracking-[0.32em] uppercase text-gold">{product.category}</p>
          <h3 className="font-serif text-lg text-foreground mt-1 leading-snug">{product.name}</h3>
          <div className="flex items-center gap-1 mt-1.5 text-foreground/70">
            <Star size={12} className="fill-gold text-gold" />
            <span className="text-xs">{product.rating}</span>
            <span className="text-xs text-foreground/40">({product.reviews})</span>
          </div>
          <div className="flex items-center justify-between mt-3">
            <div className="flex items-baseline gap-2">
              <span className="font-serif text-lg text-maroon">{formatINR(product.price)}</span>
              {product.originalPrice && (
                <span className="text-xs text-foreground/50 line-through">{formatINR(product.originalPrice)}</span>
              )}
            </div>
            <div className="flex gap-1.5">
              {product.colors.slice(0, 3).map((c) => (
                <span
                  key={c}
                  className="w-3 h-3 rounded-full border border-foreground/20"
                  style={{ backgroundColor: c }}
                  aria-label="color variant"
                />
              ))}
            </div>
          </div>
        </div>
      </Link>
    </article>
  );
}

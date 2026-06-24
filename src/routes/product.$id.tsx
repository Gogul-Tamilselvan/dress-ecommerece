import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ShoppingBag, Heart, Star, ChevronLeft, Truck, RotateCcw, Shield } from "lucide-react";
import { products, formatINR } from "@/data/products";
import { useCart } from "@/store/cart";
import { ProductCard } from "@/components/product/ProductCard";
import { toast } from "sonner";

export const Route = createFileRoute("/product/$id")({
  component: ProductDetail,
});

const SIZES = ["XS", "S", "M", "L", "XL", "XXL", "Free Size"];

function ProductDetail() {
  const { id } = Route.useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();

  const product = products.find((p) => p.id === id);

  const [selectedSize, setSelectedSize] = useState("Free Size");
  const [qty, setQty] = useState(1);
  const [wishlisted, setWishlisted] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 px-4">
        <p className="text-foreground/60">Product not found.</p>
        <Link to="/" className="text-maroon underline text-sm">Back to home</Link>
      </div>
    );
  }

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  function handleAddToCart() {
    addItem(product!, selectedSize, qty);
    toast.success(`${product!.name} added to cart`);
  }

  function handleBuyNow() {
    addItem(product!, selectedSize, qty);
    navigate({ to: "/cart" });
  }

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="bg-ivory min-h-screen">
      {/* breadcrumb */}
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10 pt-5">
        <button
          onClick={() => window.history.back()}
          className="flex items-center gap-1.5 text-[11px] tracking-[0.22em] uppercase text-foreground/60 hover:text-maroon transition-colors"
        >
          <ChevronLeft size={14} /> Back
        </button>
      </div>

      <section className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10 py-6 sm:py-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-20">

          {/* Image — full width on mobile, half on desktop */}
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden rounded-sm bg-sand">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            {product.badge && (
              <span
                className={`absolute top-3 left-3 text-[10px] tracking-[0.28em] uppercase px-2.5 py-1 rounded-sm ${
                  product.badge === "Sale"
                    ? "bg-maroon text-primary-foreground"
                    : product.badge === "New"
                    ? "bg-ivory text-maroon border border-maroon/20"
                    : "bg-green text-white"
                }`}
              >
                {product.badge}
              </span>
            )}
          </div>

          {/* Details */}
          <div className="flex flex-col">
            <p className="text-[11px] tracking-[0.38em] uppercase text-green">{product.category}</p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground mt-2 leading-tight">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mt-3">
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={13}
                    className={i < Math.round(product.rating) ? "fill-green text-green" : "text-foreground/20"}
                  />
                ))}
              </div>
              <span className="text-sm text-foreground/70">{product.rating} · {product.reviews} reviews</span>
            </div>

            {/* Price */}
            <div className="flex flex-wrap items-baseline gap-2 mt-5">
              <span className="font-serif text-2xl sm:text-3xl text-maroon">{formatINR(product.price)}</span>
              {product.originalPrice && (
                <>
                  <span className="text-sm text-foreground/40 line-through">{formatINR(product.originalPrice)}</span>
                  <span className="text-xs text-maroon bg-maroon/10 px-2 py-0.5 rounded-sm">
                    {discount}% off
                  </span>
                </>
              )}
            </div>
            <p className="text-xs text-foreground/50 mt-1">Inclusive of all taxes</p>

            {/* Description */}
            <p className="text-foreground/70 mt-4 leading-relaxed text-sm sm:text-base">{product.description}</p>

            {/* Colors */}
            <div className="mt-5">
              <p className="text-[11px] tracking-[0.28em] uppercase text-foreground/60 mb-2.5">Available Colors</p>
              <div className="flex gap-2.5">
                {product.colors.map((c) => (
                  <span
                    key={c}
                    className="w-7 h-7 rounded-full border-2 border-foreground/20 cursor-pointer hover:border-maroon transition-colors"
                    style={{ backgroundColor: c }}
                    aria-label="color"
                  />
                ))}
              </div>
            </div>

            {/* Size */}
            <div className="mt-5">
              <p className="text-[11px] tracking-[0.28em] uppercase text-foreground/60 mb-2.5">Size</p>
              <div className="flex flex-wrap gap-2">
                {SIZES.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSelectedSize(s)}
                    className={`px-3 sm:px-4 py-2 text-xs tracking-[0.18em] uppercase border rounded-sm transition-colors ${
                      selectedSize === s
                        ? "border-maroon bg-maroon text-primary-foreground"
                        : "border-maroon/25 text-foreground/70 hover:border-maroon"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="mt-5">
              <p className="text-[11px] tracking-[0.28em] uppercase text-foreground/60 mb-2.5">Quantity</p>
              <div className="flex items-center border border-maroon/25 rounded-sm w-fit">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="w-10 h-10 flex items-center justify-center text-foreground/70 hover:text-maroon transition-colors"
                >
                  −
                </button>
                <span className="w-10 text-center text-sm font-medium">{qty}</span>
                <button
                  onClick={() => setQty((q) => q + 1)}
                  className="w-10 h-10 flex items-center justify-center text-foreground/70 hover:text-maroon transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            {/* CTA — stacks on very small screens */}
            <div className="flex gap-2 sm:gap-3 mt-7">
              <button
                onClick={handleAddToCart}
                className="flex-1 flex items-center justify-center gap-1.5 bg-maroon text-primary-foreground py-3.5 sm:py-4 text-[11px] sm:text-[12px] tracking-[0.22em] sm:tracking-[0.28em] uppercase hover:bg-foreground transition-colors rounded-sm"
              >
                <ShoppingBag size={14} /> Add to Cart
              </button>
              <button
                onClick={handleBuyNow}
                className="flex-1 flex items-center justify-center gap-1.5 border border-maroon text-maroon py-3.5 sm:py-4 text-[11px] sm:text-[12px] tracking-[0.22em] sm:tracking-[0.28em] uppercase hover:bg-maroon hover:text-primary-foreground transition-colors rounded-sm"
              >
                Buy Now
              </button>
              <button
                onClick={() => {
                  setWishlisted((w) => !w);
                  toast.success(wishlisted ? "Removed from wishlist" : "Added to wishlist");
                }}
                className={`w-12 sm:w-14 flex items-center justify-center border rounded-sm transition-colors ${
                  wishlisted
                    ? "border-maroon bg-maroon/10 text-maroon"
                    : "border-maroon/25 text-foreground/60 hover:border-maroon hover:text-maroon"
                }`}
                aria-label="Wishlist"
              >
                <Heart size={16} className={wishlisted ? "fill-maroon" : ""} />
              </button>
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-3 mt-7 pt-7 border-t border-maroon/15">
              {[
                { icon: Truck, label: "Free Shipping", sub: "Orders above ₹999" },
                { icon: RotateCcw, label: "Easy Returns", sub: "Within 7 days" },
                { icon: Shield, label: "Authentic", sub: "100% genuine" },
              ].map(({ icon: Icon, label, sub }) => (
                <div key={label} className="flex flex-col items-center text-center gap-1.5">
                  <Icon size={17} className="text-green" />
                  <p className="text-[11px] font-medium text-foreground/80 leading-tight">{label}</p>
                  <p className="text-[10px] text-foreground/50 hidden sm:block">{sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Related products */}
      {related.length > 0 && (
        <section className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10 py-12 border-t border-maroon/10">
          <h2 className="font-display text-2xl sm:text-3xl text-foreground mb-6 sm:mb-8">You may also like</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

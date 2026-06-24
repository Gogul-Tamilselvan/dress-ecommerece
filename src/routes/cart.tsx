import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Trash2, ShoppingBag, ChevronRight } from "lucide-react";
import { useCart } from "@/store/cart";
import { formatINR } from "@/data/products";

export const Route = createFileRoute("/cart")({
  component: CartPage,
});

function CartPage() {
  const { items, removeItem, updateQty, total, count } = useCart();
  const navigate = useNavigate();

  const shipping = total >= 999 ? 0 : 99;
  const grandTotal = total + shipping;

  if (count === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center gap-6 bg-ivory px-4">
        <ShoppingBag size={48} className="text-maroon/30" />
        <div className="text-center">
          <h2 className="font-display text-2xl sm:text-3xl text-foreground">Your cart is empty</h2>
          <p className="text-foreground/60 mt-2 text-sm">Discover our curated collections and add pieces you love.</p>
        </div>
        <Link
          to="/"
          className="bg-maroon text-primary-foreground px-7 py-3 text-[12px] tracking-[0.28em] uppercase hover:bg-foreground transition-colors rounded-sm"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-ivory min-h-screen">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10 py-8 sm:py-12">
        <h1 className="font-display text-3xl sm:text-4xl text-foreground mb-7 sm:mb-10">Shopping Cart</h1>

        <div className="grid lg:grid-cols-3 gap-8 lg:gap-10">

          {/* Items list */}
          <div className="lg:col-span-2 space-y-4 sm:space-y-6">
            {items.map(({ product, quantity, size }) => {
              const discount = product.originalPrice
                ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
                : 0;
              return (
                <div key={`${product.id}-${size}`} className="flex gap-3 sm:gap-5 bg-white rounded-sm p-3 sm:p-4 shadow-soft">
                  <Link to="/product/$id" params={{ id: product.id }} className="shrink-0">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-20 sm:w-24 h-28 sm:h-32 object-cover rounded-sm bg-sand"
                    />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] tracking-[0.3em] uppercase text-green">{product.category}</p>
                    <Link to="/product/$id" params={{ id: product.id }}>
                      <h3 className="font-serif text-base sm:text-lg text-foreground mt-0.5 leading-snug hover:text-maroon transition-colors line-clamp-2">
                        {product.name}
                      </h3>
                    </Link>
                    <p className="text-xs text-foreground/50 mt-1">Size: {size}</p>

                    <div className="flex flex-wrap items-center gap-2 mt-2">
                      <span className="font-serif text-base sm:text-lg text-maroon">{formatINR(product.price)}</span>
                      {product.originalPrice && (
                        <span className="text-xs text-foreground/40 line-through">{formatINR(product.originalPrice)}</span>
                      )}
                      {discount > 0 && (
                        <span className="text-xs text-maroon bg-maroon/10 px-1.5 py-0.5 rounded-sm">{discount}% off</span>
                      )}
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center border border-maroon/25 rounded-sm">
                        <button
                          onClick={() => updateQty(product.id, size, quantity - 1)}
                          className="w-8 h-8 flex items-center justify-center text-foreground/60 hover:text-maroon"
                        >
                          −
                        </button>
                        <span className="w-8 text-center text-sm">{quantity}</span>
                        <button
                          onClick={() => updateQty(product.id, size, quantity + 1)}
                          className="w-8 h-8 flex items-center justify-center text-foreground/60 hover:text-maroon"
                        >
                          +
                        </button>
                      </div>
                      <button
                        onClick={() => removeItem(product.id, size)}
                        className="text-foreground/40 hover:text-maroon transition-colors p-1"
                        aria-label="Remove item"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Order summary — below items on mobile, sticky sidebar on desktop */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-sm p-5 sm:p-6 shadow-soft lg:sticky lg:top-28">
              <h2 className="font-serif text-xl text-foreground mb-5">Order Summary</h2>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-foreground/70">
                  <span>Subtotal ({count} {count === 1 ? "item" : "items"})</span>
                  <span>{formatINR(total)}</span>
                </div>
                <div className="flex justify-between text-foreground/70">
                  <span>Shipping</span>
                  <span className={shipping === 0 ? "text-maroon" : ""}>
                    {shipping === 0 ? "Free" : formatINR(shipping)}
                  </span>
                </div>
                {shipping > 0 && (
                  <p className="text-[11px] text-foreground/50">
                    Add {formatINR(999 - total)} more for free shipping
                  </p>
                )}
                <div className="border-t border-maroon/15 pt-3 flex justify-between font-medium text-base">
                  <span>Total</span>
                  <span className="text-maroon font-serif text-lg">{formatINR(grandTotal)}</span>
                </div>
              </div>

              {/* Coupon */}
              <div className="mt-5 flex gap-2">
                <input
                  type="text"
                  placeholder="Coupon code"
                  className="flex-1 border border-maroon/20 rounded-sm px-3 py-2 text-sm focus:outline-none focus:border-maroon bg-transparent"
                />
                <button className="px-3 sm:px-4 py-2 border border-maroon text-maroon text-xs tracking-[0.2em] uppercase rounded-sm hover:bg-maroon hover:text-primary-foreground transition-colors whitespace-nowrap">
                  Apply
                </button>
              </div>

              <button
                onClick={() => navigate({ to: "/checkout" })}
                className="w-full mt-5 bg-maroon text-primary-foreground py-4 text-[12px] tracking-[0.28em] uppercase flex items-center justify-center gap-2 hover:bg-foreground transition-colors rounded-sm"
              >
                Proceed to Checkout <ChevronRight size={14} />
              </button>

              <Link
                to="/"
                className="block text-center mt-4 text-[11px] tracking-[0.22em] uppercase text-foreground/50 hover:text-maroon transition-colors"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

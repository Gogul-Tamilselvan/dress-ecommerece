import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { d as useNavigate, L as Link } from "../_libs/tanstack__react-router.mjs";
import { a as useCart } from "./router-BhKZ_FFZ.mjs";
import { f as formatINR } from "./products-C3Odtipq.mjs";
import "../_libs/sonner.mjs";
import { a as ShoppingBag, l as Trash2, i as ChevronRight } from "../_libs/lucide-react.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "../_libs/isbot.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-query.mjs";
function CartPage() {
  const {
    items,
    removeItem,
    updateQty,
    total,
    count
  } = useCart();
  const navigate = useNavigate();
  const shipping = total >= 999 ? 0 : 99;
  const grandTotal = total + shipping;
  if (count === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-[70vh] flex flex-col items-center justify-center gap-6 bg-ivory px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { size: 48, className: "text-maroon/30" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl sm:text-3xl text-foreground", children: "Your cart is empty" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground/60 mt-2 text-sm", children: "Discover our curated collections and add pieces you love." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "bg-maroon text-primary-foreground px-7 py-3 text-[12px] tracking-[0.28em] uppercase hover:bg-foreground transition-colors rounded-sm", children: "Continue Shopping" })
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-ivory min-h-screen", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10 py-8 sm:py-12", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl sm:text-4xl text-foreground mb-7 sm:mb-10", children: "Shopping Cart" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-3 gap-8 lg:gap-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-2 space-y-4 sm:space-y-6", children: items.map(({
        product,
        quantity,
        size
      }) => {
        const discount = product.originalPrice ? Math.round((product.originalPrice - product.price) / product.originalPrice * 100) : 0;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 sm:gap-5 bg-white rounded-sm p-3 sm:p-4 shadow-soft", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/product/$id", params: {
            id: product.id
          }, className: "shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: product.image, alt: product.name, className: "w-20 sm:w-24 h-28 sm:h-32 object-cover rounded-sm bg-sand" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] tracking-[0.3em] uppercase text-green", children: product.category }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/product/$id", params: {
              id: product.id
            }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-serif text-base sm:text-lg text-foreground mt-0.5 leading-snug hover:text-maroon transition-colors line-clamp-2", children: product.name }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-foreground/50 mt-1", children: [
              "Size: ",
              size
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2 mt-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-serif text-base sm:text-lg text-maroon", children: formatINR(product.price) }),
              product.originalPrice && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-foreground/40 line-through", children: formatINR(product.originalPrice) }),
              discount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-maroon bg-maroon/10 px-1.5 py-0.5 rounded-sm", children: [
                discount,
                "% off"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mt-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center border border-maroon/25 rounded-sm", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => updateQty(product.id, size, quantity - 1), className: "w-8 h-8 flex items-center justify-center text-foreground/60 hover:text-maroon", children: "−" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-8 text-center text-sm", children: quantity }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => updateQty(product.id, size, quantity + 1), className: "w-8 h-8 flex items-center justify-center text-foreground/60 hover:text-maroon", children: "+" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => removeItem(product.id, size), className: "text-foreground/40 hover:text-maroon transition-colors p-1", "aria-label": "Remove item", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 15 }) })
            ] })
          ] })
        ] }, `${product.id}-${size}`);
      }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-1", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-sm p-5 sm:p-6 shadow-soft lg:sticky lg:top-28", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-serif text-xl text-foreground mb-5", children: "Order Summary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-foreground/70", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              "Subtotal (",
              count,
              " ",
              count === 1 ? "item" : "items",
              ")"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: formatINR(total) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-foreground/70", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Shipping" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: shipping === 0 ? "text-maroon" : "", children: shipping === 0 ? "Free" : formatINR(shipping) })
          ] }),
          shipping > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[11px] text-foreground/50", children: [
            "Add ",
            formatINR(999 - total),
            " more for free shipping"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-maroon/15 pt-3 flex justify-between font-medium text-base", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Total" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-maroon font-serif text-lg", children: formatINR(grandTotal) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-5 flex gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "text", placeholder: "Coupon code", className: "flex-1 border border-maroon/20 rounded-sm px-3 py-2 text-sm focus:outline-none focus:border-maroon bg-transparent" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "px-3 sm:px-4 py-2 border border-maroon text-maroon text-xs tracking-[0.2em] uppercase rounded-sm hover:bg-maroon hover:text-primary-foreground transition-colors whitespace-nowrap", children: "Apply" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => navigate({
          to: "/checkout"
        }), className: "w-full mt-5 bg-maroon text-primary-foreground py-4 text-[12px] tracking-[0.28em] uppercase flex items-center justify-center gap-2 hover:bg-foreground transition-colors rounded-sm", children: [
          "Proceed to Checkout ",
          /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 14 })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "block text-center mt-4 text-[11px] tracking-[0.22em] uppercase text-foreground/50 hover:text-maroon transition-colors", children: "Continue Shopping" })
      ] }) })
    ] })
  ] }) });
}
export {
  CartPage as component
};

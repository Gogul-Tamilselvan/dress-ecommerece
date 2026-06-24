import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { d as useNavigate, L as Link } from "../_libs/tanstack__react-router.mjs";
import { p as products, f as formatINR } from "./products-C3Odtipq.mjs";
import { R as Route, a as useCart } from "./router-BhKZ_FFZ.mjs";
import { P as ProductCard } from "./ProductCard-CH2OQUbz.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { s as ChevronLeft, e as Star, a as ShoppingBag, H as Heart, T as Truck, R as RotateCcw, t as Shield } from "../_libs/lucide-react.mjs";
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
const SIZES = ["XS", "S", "M", "L", "XL", "XXL", "Free Size"];
function ProductDetail() {
  const {
    id
  } = Route.useParams();
  const navigate = useNavigate();
  const {
    addItem
  } = useCart();
  const product = products.find((p) => p.id === id);
  const [selectedSize, setSelectedSize] = reactExports.useState("Free Size");
  const [qty, setQty] = reactExports.useState(1);
  const [wishlisted, setWishlisted] = reactExports.useState(false);
  if (!product) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen flex flex-col items-center justify-center gap-4 px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground/60", children: "Product not found." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "text-maroon underline text-sm", children: "Back to home" })
    ] });
  }
  const discount = product.originalPrice ? Math.round((product.originalPrice - product.price) / product.originalPrice * 100) : 0;
  function handleAddToCart() {
    addItem(product, selectedSize, qty);
    toast.success(`${product.name} added to cart`);
  }
  function handleBuyNow() {
    addItem(product, selectedSize, qty);
    navigate({
      to: "/cart"
    });
  }
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-ivory min-h-screen", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10 pt-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => window.history.back(), className: "flex items-center gap-1.5 text-[11px] tracking-[0.22em] uppercase text-foreground/60 hover:text-maroon transition-colors", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { size: 14 }),
      " Back"
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10 py-6 sm:py-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-2 gap-8 lg:gap-20", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-[4/5] overflow-hidden rounded-sm bg-sand", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: product.image, alt: product.name, className: "w-full h-full object-cover" }) }),
        product.badge && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `absolute top-3 left-3 text-[10px] tracking-[0.28em] uppercase px-2.5 py-1 rounded-sm ${product.badge === "Sale" ? "bg-maroon text-primary-foreground" : product.badge === "New" ? "bg-ivory text-maroon border border-maroon/20" : "bg-green text-white"}`, children: product.badge })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] tracking-[0.38em] uppercase text-green", children: product.category }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl sm:text-4xl lg:text-5xl text-foreground mt-2 leading-tight", children: product.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-0.5", children: Array.from({
            length: 5
          }).map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { size: 13, className: i < Math.round(product.rating) ? "fill-green text-green" : "text-foreground/20" }, i)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-foreground/70", children: [
            product.rating,
            " · ",
            product.reviews,
            " reviews"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-baseline gap-2 mt-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-serif text-2xl sm:text-3xl text-maroon", children: formatINR(product.price) }),
          product.originalPrice && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-foreground/40 line-through", children: formatINR(product.originalPrice) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-maroon bg-maroon/10 px-2 py-0.5 rounded-sm", children: [
              discount,
              "% off"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-foreground/50 mt-1", children: "Inclusive of all taxes" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground/70 mt-4 leading-relaxed text-sm sm:text-base", children: product.description }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] tracking-[0.28em] uppercase text-foreground/60 mb-2.5", children: "Available Colors" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2.5", children: product.colors.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-7 h-7 rounded-full border-2 border-foreground/20 cursor-pointer hover:border-maroon transition-colors", style: {
            backgroundColor: c
          }, "aria-label": "color" }, c)) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] tracking-[0.28em] uppercase text-foreground/60 mb-2.5", children: "Size" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: SIZES.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setSelectedSize(s), className: `px-3 sm:px-4 py-2 text-xs tracking-[0.18em] uppercase border rounded-sm transition-colors ${selectedSize === s ? "border-maroon bg-maroon text-primary-foreground" : "border-maroon/25 text-foreground/70 hover:border-maroon"}`, children: s }, s)) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] tracking-[0.28em] uppercase text-foreground/60 mb-2.5", children: "Quantity" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center border border-maroon/25 rounded-sm w-fit", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setQty((q) => Math.max(1, q - 1)), className: "w-10 h-10 flex items-center justify-center text-foreground/70 hover:text-maroon transition-colors", children: "−" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-10 text-center text-sm font-medium", children: qty }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setQty((q) => q + 1), className: "w-10 h-10 flex items-center justify-center text-foreground/70 hover:text-maroon transition-colors", children: "+" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 sm:gap-3 mt-7", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: handleAddToCart, className: "flex-1 flex items-center justify-center gap-1.5 bg-maroon text-primary-foreground py-3.5 sm:py-4 text-[11px] sm:text-[12px] tracking-[0.22em] sm:tracking-[0.28em] uppercase hover:bg-foreground transition-colors rounded-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { size: 14 }),
            " Add to Cart"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: handleBuyNow, className: "flex-1 flex items-center justify-center gap-1.5 border border-maroon text-maroon py-3.5 sm:py-4 text-[11px] sm:text-[12px] tracking-[0.22em] sm:tracking-[0.28em] uppercase hover:bg-maroon hover:text-primary-foreground transition-colors rounded-sm", children: "Buy Now" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => {
            setWishlisted((w) => !w);
            toast.success(wishlisted ? "Removed from wishlist" : "Added to wishlist");
          }, className: `w-12 sm:w-14 flex items-center justify-center border rounded-sm transition-colors ${wishlisted ? "border-maroon bg-maroon/10 text-maroon" : "border-maroon/25 text-foreground/60 hover:border-maroon hover:text-maroon"}`, "aria-label": "Wishlist", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { size: 16, className: wishlisted ? "fill-maroon" : "" }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-3 mt-7 pt-7 border-t border-maroon/15", children: [{
          icon: Truck,
          label: "Free Shipping",
          sub: "Orders above ₹999"
        }, {
          icon: RotateCcw,
          label: "Easy Returns",
          sub: "Within 7 days"
        }, {
          icon: Shield,
          label: "Authentic",
          sub: "100% genuine"
        }].map(({
          icon: Icon,
          label,
          sub
        }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center text-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 17, className: "text-green" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-medium text-foreground/80 leading-tight", children: label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-foreground/50 hidden sm:block", children: sub })
        ] }, label)) })
      ] })
    ] }) }),
    related.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10 py-12 border-t border-maroon/10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl sm:text-3xl text-foreground mb-6 sm:mb-8", children: "You may also like" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6", children: related.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(ProductCard, { product: p }, p.id)) })
    ] })
  ] });
}
export {
  ProductDetail as component
};

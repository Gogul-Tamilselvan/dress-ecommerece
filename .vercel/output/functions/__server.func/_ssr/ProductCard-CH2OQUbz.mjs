import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { f as formatINR } from "./products-C3Odtipq.mjs";
import { a as useCart } from "./router-BhKZ_FFZ.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { H as Heart, a as ShoppingBag, E as Eye, e as Star } from "../_libs/lucide-react.mjs";
function ProductCard({ product }) {
  const { addItem } = useCart();
  const discount = product.originalPrice ? Math.round((product.originalPrice - product.price) / product.originalPrice * 100) : 0;
  function handleAddToCart(e) {
    e.preventDefault();
    addItem(product);
    toast.success(`${product.name} added to cart`);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("article", { className: "group", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/product/$id", params: { id: product.id }, className: "block", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative overflow-hidden bg-sand rounded-sm aspect-[4/5]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "img",
        {
          src: product.image,
          alt: product.name,
          loading: "lazy",
          className: "absolute inset-0 w-full h-full object-cover transition-transform duration-[1100ms] group-hover:scale-[1.06]"
        }
      ),
      product.badge && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "span",
        {
          className: `absolute top-3 left-3 text-[10px] tracking-[0.28em] uppercase px-2.5 py-1 rounded-sm backdrop-blur ${product.badge === "Sale" ? "bg-maroon text-primary-foreground" : product.badge === "New" ? "bg-ivory text-maroon" : "bg-green text-white"}`,
          children: product.badge
        }
      ),
      discount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "absolute top-3 right-3 text-[10px] tracking-[0.18em] uppercase bg-ivory/90 text-maroon px-2 py-1 rounded-sm", children: [
        "−",
        discount,
        "%"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          "aria-label": "Wishlist",
          onClick: (e) => {
            e.preventDefault();
            toast.success("Added to wishlist");
          },
          className: "absolute bottom-3 right-3 w-9 h-9 rounded-full bg-ivory/90 backdrop-blur flex items-center justify-center text-maroon shadow-soft opacity-0 group-hover:opacity-100 transition-opacity",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { size: 15 })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-x-3 bottom-3 flex gap-2 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            onClick: handleAddToCart,
            className: "flex-1 bg-maroon text-primary-foreground text-[11px] tracking-[0.28em] uppercase py-3 flex items-center justify-center gap-2 hover:bg-foreground transition-colors rounded-sm",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { size: 13 }),
              " Add"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Link,
          {
            to: "/product/$id",
            params: { id: product.id },
            "aria-label": "Quick view",
            className: "w-11 bg-ivory text-maroon flex items-center justify-center rounded-sm",
            onClick: (e) => e.stopPropagation(),
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { size: 15 })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pt-4 px-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] tracking-[0.32em] uppercase text-green", children: product.category }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-serif text-lg text-foreground mt-1 leading-snug", children: product.name }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 mt-1.5 text-foreground/70", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { size: 12, className: "fill-green text-green" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs", children: product.rating }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-foreground/40", children: [
          "(",
          product.reviews,
          ")"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mt-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-baseline gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-serif text-lg text-maroon", children: formatINR(product.price) }),
          product.originalPrice && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-foreground/50 line-through", children: formatINR(product.originalPrice) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1.5", children: product.colors.slice(0, 3).map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: "w-3 h-3 rounded-full border border-foreground/20",
            style: { backgroundColor: c },
            "aria-label": "color variant"
          },
          c
        )) })
      ] })
    ] })
  ] }) });
}
export {
  ProductCard as P
};

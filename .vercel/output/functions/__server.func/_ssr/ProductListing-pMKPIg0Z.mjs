import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { p as products } from "./products-C3Odtipq.mjs";
import { P as ProductCard } from "./ProductCard-CH2OQUbz.mjs";
import { d as SlidersHorizontal } from "../_libs/lucide-react.mjs";
function ProductListing({
  filter,
  title
}) {
  const filtered = reactExports.useMemo(() => products.filter(filter), [filter]);
  const [sort, setSort] = reactExports.useState("featured");
  const sorted = reactExports.useMemo(() => {
    const arr = [...filtered];
    if (sort === "price-asc") arr.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") arr.sort((a, b) => b.price - a.price);
    if (sort === "rating") arr.sort((a, b) => b.rating - a.rating);
    return arr;
  }, [filtered, sort]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-20 bg-ivory", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-[1400px] px-6 lg:px-10", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between border-b border-maroon/15 pb-5 mb-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-foreground/70", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-maroon font-medium", children: sorted.length }),
        " pieces in ",
        title
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "hidden md:inline-flex items-center gap-2 text-[11px] tracking-[0.28em] uppercase text-foreground/70 hover:text-maroon", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SlidersHorizontal, { size: 14 }),
          " Filter"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "select",
          {
            value: sort,
            onChange: (e) => setSort(e.target.value),
            className: "bg-transparent text-[11px] tracking-[0.22em] uppercase border border-maroon/20 px-3 py-2 rounded-sm text-foreground/80 focus:outline-none focus:border-maroon",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "featured", children: "Featured" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "price-asc", children: "Price · Low to High" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "price-desc", children: "Price · High to Low" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "rating", children: "Top Rated" })
            ]
          }
        )
      ] })
    ] }),
    sorted.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-center py-20 text-foreground/60", children: "No pieces in this edit yet." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8", children: sorted.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(ProductCard, { product: p }, p.id)) })
  ] }) });
}
export {
  ProductListing as P
};

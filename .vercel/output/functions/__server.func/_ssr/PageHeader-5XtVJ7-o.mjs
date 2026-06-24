import { j as jsxRuntimeExports } from "../_libs/react.mjs";
function PageHeader({
  eyebrow,
  title,
  subtitle,
  image
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "relative", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-[52vh] min-h-[420px] overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: image, alt: "", className: "absolute inset-0 w-full h-full object-cover" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-foreground/45" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-full flex flex-col items-center justify-center text-center text-primary-foreground px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] tracking-[0.4em] uppercase text-green", children: eyebrow }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "h1",
        {
          className: "font-display text-5xl md:text-7xl mt-5 leading-[1] max-w-3xl",
          dangerouslySetInnerHTML: { __html: title }
        }
      ),
      subtitle && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-5 max-w-xl text-primary-foreground/80", children: subtitle })
    ] })
  ] }) });
}
export {
  PageHeader as P
};

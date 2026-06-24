import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { f as formatINR } from "./products-C3Odtipq.mjs";
import { C as CircleCheck, b as MapPin, f as Package, T as Truck } from "../_libs/lucide-react.mjs";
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
function OrderSuccessPage() {
  const [order, setOrder] = reactExports.useState(null);
  reactExports.useEffect(() => {
    try {
      const raw = localStorage.getItem("aarambh_last_order");
      if (raw) setOrder(JSON.parse(raw));
    } catch {
    }
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-ivory min-h-screen", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-[680px] px-4 sm:px-6 py-12 sm:py-16 text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center mb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-maroon/10 flex items-center justify-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 34, className: "text-maroon sm:hidden" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 40, className: "text-maroon hidden sm:block" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] tracking-[0.4em] uppercase text-green", children: "Order Confirmed" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl sm:text-4xl lg:text-5xl text-foreground mt-3 leading-tight", children: "Thank you for your order!" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground/60 mt-3 leading-relaxed text-sm sm:text-base", children: "Your order has been placed successfully. We'll send you a confirmation shortly." }),
    order && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-7 bg-white rounded-sm shadow-soft p-4 sm:p-6 text-left", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between mb-4 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] tracking-[0.3em] uppercase text-foreground/50", children: "Order ID" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground mt-0.5 text-sm break-all", children: order.id })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "shrink-0 text-[10px] tracking-[0.22em] uppercase bg-maroon/10 text-maroon px-2.5 py-1.5 rounded-sm", children: order.status })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3 border-t border-maroon/10 pt-4", children: order.items.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: item.productImage, alt: item.productName, className: "w-12 sm:w-14 rounded-sm bg-sand object-cover shrink-0", style: {
            height: "4rem"
          } }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground leading-snug line-clamp-2", children: item.productName }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-foreground/50 mt-0.5", children: [
              "Size: ",
              item.size,
              " · Qty: ",
              item.quantity
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-maroon font-medium mt-0.5", children: formatINR(item.price * item.quantity) })
          ] })
        ] }, `${item.productId}-${item.size}`)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-maroon/10 mt-4 pt-4 flex justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-foreground/70", children: "Order Total" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-serif text-lg text-maroon", children: formatINR(order.total) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 bg-white rounded-sm shadow-soft p-4 sm:p-5 text-left", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-2.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 14, className: "text-green shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] tracking-[0.28em] uppercase text-foreground/60", children: "Delivery Address" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-foreground/80", children: [
          order.address.line1,
          order.address.line2 ? `, ${order.address.line2}` : ""
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-foreground/80", children: [
          order.address.city,
          ", ",
          order.address.state,
          " – ",
          order.address.pincode
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 bg-white rounded-sm shadow-soft p-4 sm:p-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between relative", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute left-5 right-5 top-5 h-px bg-maroon/15 z-0" }),
        [{
          icon: CircleCheck,
          label: "Confirmed",
          done: true
        }, {
          icon: Package,
          label: "Packed",
          done: false
        }, {
          icon: Truck,
          label: "Shipped",
          done: false
        }, {
          icon: MapPin,
          label: "Delivered",
          done: false
        }].map(({
          icon: Icon,
          label,
          done
        }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-1.5 z-10 flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center ${done ? "bg-maroon text-primary-foreground" : "bg-sand text-foreground/40"}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 15 }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: `text-[9px] sm:text-[10px] tracking-[0.15em] sm:tracking-[0.2em] uppercase text-center ${done ? "text-maroon" : "text-foreground/40"}`, children: label })
        ] }, label))
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3 justify-center mt-8 sm:mt-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "bg-maroon text-primary-foreground px-7 py-3.5 text-[12px] tracking-[0.28em] uppercase hover:bg-foreground transition-colors rounded-sm", children: "Continue Shopping" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/account", className: "border border-maroon text-maroon px-7 py-3.5 text-[12px] tracking-[0.28em] uppercase hover:bg-maroon hover:text-primary-foreground transition-colors rounded-sm", children: "View My Orders" })
    ] })
  ] }) });
}
export {
  OrderSuccessPage as component
};

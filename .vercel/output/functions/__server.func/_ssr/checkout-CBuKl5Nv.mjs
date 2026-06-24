import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { d as useNavigate } from "../_libs/tanstack__react-router.mjs";
import { a as useCart, u as useAuth } from "./router-BhKZ_FFZ.mjs";
import { f as formatINR } from "./products-C3Odtipq.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { i as ChevronRight, j as ChevronUp, k as ChevronDown, L as Lock } from "../_libs/lucide-react.mjs";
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
const PAYMENT_METHODS = [{
  id: "upi",
  label: "UPI"
}, {
  id: "card",
  label: "Credit / Debit Card"
}, {
  id: "netbanking",
  label: "Net Banking"
}, {
  id: "cod",
  label: "Cash on Delivery"
}];
function CheckoutPage() {
  const {
    items,
    total,
    count,
    clearCart
  } = useCart();
  const {
    user,
    addOrder
  } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = reactExports.useState("address");
  const [paymentMethod, setPaymentMethod] = reactExports.useState("upi");
  const [placing, setPlacing] = reactExports.useState(false);
  const [summaryOpen, setSummaryOpen] = reactExports.useState(false);
  const [form, setForm] = reactExports.useState({
    name: user?.name ?? "",
    email: user?.email ?? "",
    phone: user?.phone ?? "",
    line1: "",
    line2: "",
    city: "",
    state: "",
    pincode: ""
  });
  const shipping = total >= 999 ? 0 : 99;
  const grandTotal = total + shipping;
  if (count === 0) {
    navigate({
      to: "/cart"
    });
    return null;
  }
  function handleFormChange(e) {
    setForm((f) => ({
      ...f,
      [e.target.name]: e.target.value
    }));
  }
  function validateAddress() {
    const required = ["name", "email", "phone", "line1", "city", "state", "pincode"];
    for (const field of required) {
      if (!form[field].trim()) {
        toast.error(`Please fill in ${field}`);
        return false;
      }
    }
    if (!/^\d{6}$/.test(form.pincode)) {
      toast.error("Enter a valid 6-digit pincode");
      return false;
    }
    if (!/^\d{10}$/.test(form.phone)) {
      toast.error("Enter a valid 10-digit phone number");
      return false;
    }
    return true;
  }
  function handlePlaceOrder() {
    if (!validateAddress()) return;
    setPlacing(true);
    const address = {
      id: `addr_${Date.now()}`,
      label: "Delivery Address",
      line1: form.line1,
      line2: form.line2,
      city: form.city,
      state: form.state,
      pincode: form.pincode
    };
    const order = {
      id: `ORD${Date.now()}`,
      date: (/* @__PURE__ */ new Date()).toISOString(),
      items: items.map((i) => ({
        productId: i.product.id,
        productName: i.product.name,
        productImage: i.product.image,
        size: i.size,
        quantity: i.quantity,
        price: i.product.price
      })),
      total: grandTotal,
      status: "Processing",
      address
    };
    setTimeout(() => {
      if (user) addOrder(order);
      localStorage.setItem("aarambh_last_order", JSON.stringify(order));
      clearCart();
      setPlacing(false);
      navigate({
        to: "/order-success"
      });
    }, 1500);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-ivory min-h-screen", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10 py-8 sm:py-12", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl sm:text-4xl text-foreground mb-2", children: "Checkout" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-7 sm:mb-10 text-[11px] tracking-[0.28em] uppercase", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: step === "address" ? "text-maroon font-medium" : "text-foreground/40", children: "1. Delivery" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 12, className: "text-foreground/30" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: step === "payment" ? "text-maroon font-medium" : "text-foreground/40", children: "2. Payment" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:hidden mb-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setSummaryOpen((o) => !o), className: "w-full flex items-center justify-between bg-white rounded-sm p-4 shadow-soft text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-foreground/70", children: [
          "Order summary · ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-maroon font-medium", children: formatINR(grandTotal) })
        ] }),
        summaryOpen ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { size: 16, className: "text-foreground/50" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { size: 16, className: "text-foreground/50" })
      ] }),
      summaryOpen && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-white rounded-sm shadow-soft px-4 pb-4 mt-0.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(OrderSummaryContent, { items, total, shipping, grandTotal }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-3 gap-8 lg:gap-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-2", children: [
        step === "address" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-sm p-5 sm:p-6 shadow-soft", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-serif text-xl text-foreground mb-5", children: "Delivery Details" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Full Name", name: "name", value: form.name, onChange: handleFormChange }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Email", name: "email", type: "email", value: form.email, onChange: handleFormChange }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Phone", name: "phone", type: "tel", value: form.phone, onChange: handleFormChange, placeholder: "10-digit mobile number" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Address Line 1", name: "line1", value: form.line1, onChange: handleFormChange, className: "sm:col-span-2" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Address Line 2 (optional)", name: "line2", value: form.line2, onChange: handleFormChange, className: "sm:col-span-2" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "City", name: "city", value: form.city, onChange: handleFormChange }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "State", name: "state", value: form.state, onChange: handleFormChange }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Pincode", name: "pincode", value: form.pincode, onChange: handleFormChange, placeholder: "6-digit pincode" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => {
            if (validateAddress()) setStep("payment");
          }, className: "mt-6 w-full bg-maroon text-primary-foreground py-4 text-[12px] tracking-[0.28em] uppercase flex items-center justify-center gap-2 hover:bg-foreground transition-colors rounded-sm", children: [
            "Continue to Payment ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 14 })
          ] })
        ] }),
        step === "payment" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-sm p-5 sm:p-6 shadow-soft", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-serif text-xl text-foreground", children: "Payment Method" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setStep("address"), className: "text-[11px] tracking-[0.22em] uppercase text-maroon hover:underline", children: "Edit" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-sand rounded-sm p-3 sm:p-4 mb-5 text-sm text-foreground/70", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground", children: form.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
              form.line1,
              form.line2 ? `, ${form.line2}` : ""
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
              form.city,
              ", ",
              form.state,
              " – ",
              form.pincode
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: form.phone })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2.5", children: PAYMENT_METHODS.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: `flex items-center gap-3 p-3.5 sm:p-4 border rounded-sm cursor-pointer transition-colors ${paymentMethod === m.id ? "border-maroon bg-maroon/5" : "border-maroon/20 hover:border-maroon/40"}`, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "radio", name: "payment", value: m.id, checked: paymentMethod === m.id, onChange: () => setPaymentMethod(m.id), className: "accent-maroon" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-foreground/80", children: m.label })
          ] }, m.id)) }),
          paymentMethod === "card" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 grid sm:grid-cols-2 gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Card Number", name: "cardNumber", value: "", onChange: () => {
            }, placeholder: "1234 5678 9012 3456", className: "sm:col-span-2" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Name on Card", name: "cardName", value: "", onChange: () => {
            } }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Expiry", name: "expiry", value: "", onChange: () => {
              }, placeholder: "MM/YY" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "CVV", name: "cvv", value: "", onChange: () => {
              }, placeholder: "•••" })
            ] })
          ] }),
          paymentMethod === "upi" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "UPI ID", name: "upiId", value: "", onChange: () => {
          }, placeholder: "yourname@upi" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: handlePlaceOrder, disabled: placing, className: "mt-6 w-full bg-maroon text-primary-foreground py-4 text-[12px] tracking-[0.28em] uppercase flex items-center justify-center gap-2 hover:bg-foreground transition-colors rounded-sm disabled:opacity-60 disabled:cursor-not-allowed", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { size: 13 }),
            placing ? "Placing Order…" : `Place Order · ${formatINR(grandTotal)}`
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-center text-[10px] text-foreground/40 mt-3 tracking-[0.18em] uppercase", children: "Secured by 256-bit SSL encryption" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden lg:block lg:col-span-1", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-sm p-6 shadow-soft sticky top-28", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-serif text-xl text-foreground mb-5", children: "Order Summary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(OrderSummaryContent, { items, total, shipping, grandTotal })
      ] }) })
    ] })
  ] }) });
}
function OrderSummaryContent({
  items,
  total,
  shipping,
  grandTotal
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4 max-h-64 overflow-y-auto pr-1", children: items.map(({
      product,
      quantity,
      size
    }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: product.image, alt: product.name, className: "w-14 rounded-sm bg-sand object-cover shrink-0", style: {
        height: "4.5rem"
      } }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground leading-snug line-clamp-2", children: product.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-foreground/50 mt-0.5", children: [
          "Size: ",
          size,
          " · Qty: ",
          quantity
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-maroon font-medium mt-1", children: formatINR(product.price * quantity) })
      ] })
    ] }, `${product.id}-${size}`)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-maroon/15 mt-4 pt-4 space-y-2 text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-foreground/70", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Subtotal" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: formatINR(total) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-foreground/70", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Shipping" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: shipping === 0 ? "text-maroon" : "", children: shipping === 0 ? "Free" : formatINR(shipping) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-medium text-base pt-2 border-t border-maroon/10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Total" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-maroon font-serif text-lg", children: formatINR(grandTotal) })
      ] })
    ] })
  ] });
}
function Field({
  label,
  name,
  value,
  onChange,
  type = "text",
  placeholder,
  className = ""
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-[10px] tracking-[0.28em] uppercase text-foreground/60 mb-1.5", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type, name, value, onChange, placeholder, className: "w-full border border-maroon/20 rounded-sm px-3 py-2.5 text-sm focus:outline-none focus:border-maroon bg-transparent text-foreground placeholder:text-foreground/30" })
  ] });
}
export {
  CheckoutPage as component
};

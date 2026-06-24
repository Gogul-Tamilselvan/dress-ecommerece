import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { d as useNavigate, L as Link } from "../_libs/tanstack__react-router.mjs";
import { u as useAuth } from "./router-BhKZ_FFZ.mjs";
import { f as formatINR } from "./products-C3Odtipq.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { m as LogOut, U as User, f as Package, b as MapPin, i as ChevronRight, n as Pen, o as Check, X } from "../_libs/lucide-react.mjs";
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
const TAB_CONFIG = [{
  id: "profile",
  icon: User,
  label: "Profile"
}, {
  id: "orders",
  icon: Package,
  label: "My Orders"
}, {
  id: "addresses",
  icon: MapPin,
  label: "Addresses"
}];
function AccountPage() {
  const {
    user,
    logout,
    isLoggedIn
  } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = reactExports.useState("profile");
  if (!isLoggedIn) {
    navigate({
      to: "/login"
    });
    return null;
  }
  function handleLogout() {
    logout();
    toast.success("Signed out successfully");
    navigate({
      to: "/"
    });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-ivory min-h-screen", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10 py-8 sm:py-12", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start sm:items-center justify-between mb-7 sm:mb-10 gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] tracking-[0.38em] uppercase text-green", children: "My Account" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display text-3xl sm:text-4xl text-foreground mt-1", children: [
          "Welcome, ",
          user.name.split(" ")[0]
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: handleLogout, className: "flex items-center gap-1.5 text-[11px] tracking-[0.22em] uppercase text-foreground/60 hover:text-maroon transition-colors shrink-0 mt-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { size: 14 }),
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline", children: "Sign Out" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex lg:hidden gap-1 mb-6 bg-white rounded-sm shadow-soft p-1 overflow-x-auto", children: TAB_CONFIG.map(({
      id,
      icon: Icon,
      label
    }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setTab(id), className: `flex-1 min-w-[90px] flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-sm text-xs tracking-[0.18em] uppercase transition-colors whitespace-nowrap ${tab === id ? "bg-maroon text-primary-foreground" : "text-foreground/60 hover:text-maroon"}`, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 13 }),
      " ",
      label
    ] }, id)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-4 gap-6 lg:gap-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden lg:block lg:col-span-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "bg-white rounded-sm shadow-soft overflow-hidden", children: TAB_CONFIG.map(({
        id,
        icon: Icon,
        label
      }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setTab(id), className: `w-full flex items-center justify-between px-5 py-4 text-sm transition-colors border-b border-maroon/10 last:border-0 ${tab === id ? "bg-maroon/5 text-maroon" : "text-foreground/70 hover:bg-sand"}`, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 15 }),
          label
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 13, className: "text-foreground/30" })
      ] }, id)) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-3", children: [
        tab === "profile" && /* @__PURE__ */ jsxRuntimeExports.jsx(ProfileTab, {}),
        tab === "orders" && /* @__PURE__ */ jsxRuntimeExports.jsx(OrdersTab, {}),
        tab === "addresses" && /* @__PURE__ */ jsxRuntimeExports.jsx(AddressesTab, {})
      ] })
    ] })
  ] }) });
}
function ProfileTab() {
  const {
    user,
    updateUser
  } = useAuth();
  const [editing, setEditing] = reactExports.useState(false);
  const [form, setForm] = reactExports.useState({
    name: user.name,
    phone: user.phone ?? ""
  });
  function handleSave() {
    if (!form.name.trim()) {
      toast.error("Name cannot be empty");
      return;
    }
    updateUser({
      name: form.name,
      phone: form.phone
    });
    toast.success("Profile updated");
    setEditing(false);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-sm shadow-soft p-5 sm:p-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-serif text-xl text-foreground", children: "Personal Information" }),
      !editing ? /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setEditing(true), className: "flex items-center gap-1.5 text-[11px] tracking-[0.22em] uppercase text-maroon hover:underline", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Pen, { size: 12 }),
        " Edit"
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: handleSave, className: "flex items-center gap-1 text-[11px] tracking-[0.22em] uppercase text-maroon hover:underline", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { size: 12 }),
          " Save"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => {
          setEditing(false);
          setForm({
            name: user.name,
            phone: user.phone ?? ""
          });
        }, className: "flex items-center gap-1 text-[11px] tracking-[0.22em] uppercase text-foreground/50 hover:underline", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 12 }),
          " Cancel"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 gap-4 sm:gap-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(InfoField, { label: "Full Name", value: form.name, editing, onChange: (v) => setForm((f) => ({
        ...f,
        name: v
      })) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(InfoField, { label: "Email Address", value: user.email, editing: false }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(InfoField, { label: "Phone Number", value: form.phone, editing, onChange: (v) => setForm((f) => ({
        ...f,
        phone: v
      })), placeholder: "10-digit mobile number" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-3 sm:gap-4 mt-7 pt-6 border-t border-maroon/10", children: [{
      label: "Total Orders",
      value: user.orders.length
    }, {
      label: "Wishlist",
      value: 0
    }, {
      label: "Addresses",
      value: user.addresses.length
    }].map(({
      label,
      value
    }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-serif text-2xl sm:text-3xl text-maroon", children: value }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[9px] sm:text-[10px] tracking-[0.18em] sm:tracking-[0.22em] uppercase text-foreground/50 mt-1 leading-tight", children: label })
    ] }, label)) })
  ] });
}
function OrdersTab() {
  const {
    user
  } = useAuth();
  const orders = user.orders;
  if (orders.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-sm shadow-soft p-8 sm:p-10 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { size: 36, className: "text-maroon/30 mx-auto mb-4" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-serif text-xl text-foreground", children: "No orders yet" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground/60 mt-2 text-sm", children: "Your order history will appear here." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "inline-block mt-5 bg-maroon text-primary-foreground px-6 py-2.5 text-[11px] tracking-[0.28em] uppercase hover:bg-foreground transition-colors rounded-sm", children: "Start Shopping" })
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: orders.map((order) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-sm shadow-soft p-4 sm:p-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between mb-4 gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] tracking-[0.28em] uppercase text-foreground/50", children: "Order ID" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground mt-0.5 text-sm truncate", children: order.id }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-foreground/50 mt-0.5", children: new Date(order.date).toLocaleDateString("en-IN", {
          day: "numeric",
          month: "long",
          year: "numeric"
        }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `shrink-0 text-[10px] tracking-[0.18em] uppercase px-2.5 py-1.5 rounded-sm ${order.status === "Delivered" ? "bg-green-50 text-green-700" : order.status === "Shipped" ? "bg-blue-50 text-blue-700" : order.status === "Cancelled" ? "bg-red-50 text-red-700" : "bg-maroon/10 text-maroon"}`, children: order.status })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: order.items.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: item.productImage, alt: item.productName, className: "w-11 sm:w-12 rounded-sm bg-sand object-cover shrink-0", style: {
        height: "3.5rem"
      } }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground leading-snug line-clamp-2", children: item.productName }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-foreground/50", children: [
          "Size: ",
          item.size,
          " · Qty: ",
          item.quantity
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-maroon font-medium shrink-0", children: formatINR(item.price * item.quantity) })
    ] }, `${item.productId}-${item.size}`)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mt-4 pt-4 border-t border-maroon/10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-foreground/60", children: "Order Total" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-serif text-lg text-maroon", children: formatINR(order.total) })
    ] })
  ] }, order.id)) });
}
function AddressesTab() {
  const {
    user,
    updateUser
  } = useAuth();
  const [adding, setAdding] = reactExports.useState(false);
  const [form, setForm] = reactExports.useState({
    label: "",
    line1: "",
    line2: "",
    city: "",
    state: "",
    pincode: ""
  });
  function handleAdd() {
    if (!form.line1 || !form.city || !form.state || !form.pincode) {
      toast.error("Please fill in all required fields");
      return;
    }
    const newAddr = {
      id: `addr_${Date.now()}`,
      label: form.label || "Home",
      line1: form.line1,
      line2: form.line2,
      city: form.city,
      state: form.state,
      pincode: form.pincode
    };
    updateUser({
      addresses: [...user.addresses, newAddr]
    });
    toast.success("Address saved");
    setAdding(false);
    setForm({
      label: "",
      line1: "",
      line2: "",
      city: "",
      state: "",
      pincode: ""
    });
  }
  function handleDelete(id) {
    updateUser({
      addresses: user.addresses.filter((a) => a.id !== id)
    });
    toast.success("Address removed");
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
    user.addresses.map((addr) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-sm shadow-soft p-4 sm:p-5 flex items-start justify-between gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] tracking-[0.28em] uppercase text-green mb-1", children: addr.label }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-foreground", children: [
          addr.line1,
          addr.line2 ? `, ${addr.line2}` : ""
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-foreground/70", children: [
          addr.city,
          ", ",
          addr.state,
          " – ",
          addr.pincode
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => handleDelete(addr.id), className: "text-foreground/30 hover:text-maroon transition-colors p-1 shrink-0", "aria-label": "Delete address", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 15 }) })
    ] }, addr.id)),
    adding ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-sm shadow-soft p-5 sm:p-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-serif text-lg text-foreground mb-4", children: "New Address" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 gap-4", children: [{
        label: "Label (e.g. Home)",
        name: "label",
        placeholder: "Home",
        span: false
      }, {
        label: "Address Line 1 *",
        name: "line1",
        placeholder: "Street, area",
        span: true
      }, {
        label: "Address Line 2",
        name: "line2",
        placeholder: "Landmark (optional)",
        span: true
      }, {
        label: "City *",
        name: "city",
        placeholder: "",
        span: false
      }, {
        label: "State *",
        name: "state",
        placeholder: "",
        span: false
      }, {
        label: "Pincode *",
        name: "pincode",
        placeholder: "6-digit",
        span: false
      }].map(({
        label,
        name,
        placeholder,
        span
      }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: span ? "sm:col-span-2" : "", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-[10px] tracking-[0.28em] uppercase text-foreground/60 mb-1.5", children: label }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "text", value: form[name], onChange: (e) => setForm((f) => ({
          ...f,
          [name]: e.target.value
        })), placeholder, className: "w-full border border-maroon/20 rounded-sm px-3 py-2.5 text-sm focus:outline-none focus:border-maroon bg-transparent" })
      ] }, name)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3 mt-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: handleAdd, className: "bg-maroon text-primary-foreground px-6 py-2.5 text-[11px] tracking-[0.28em] uppercase hover:bg-foreground transition-colors rounded-sm", children: "Save Address" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setAdding(false), className: "border border-maroon/25 text-foreground/60 px-6 py-2.5 text-[11px] tracking-[0.28em] uppercase hover:border-maroon hover:text-maroon transition-colors rounded-sm", children: "Cancel" })
      ] })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setAdding(true), className: "w-full border-2 border-dashed border-maroon/25 rounded-sm py-5 text-[11px] tracking-[0.28em] uppercase text-foreground/50 hover:border-maroon hover:text-maroon transition-colors", children: "+ Add New Address" })
  ] });
}
function InfoField({
  label,
  value,
  editing,
  onChange,
  placeholder
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] tracking-[0.28em] uppercase text-foreground/50 mb-1.5", children: label }),
    editing && onChange ? /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "text", value, onChange: (e) => onChange(e.target.value), placeholder, className: "w-full border border-maroon/20 rounded-sm px-3 py-2.5 text-sm focus:outline-none focus:border-maroon bg-transparent" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground py-2.5", children: value || /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground/30", children: "Not set" }) })
  ] });
}
export {
  AccountPage as component
};

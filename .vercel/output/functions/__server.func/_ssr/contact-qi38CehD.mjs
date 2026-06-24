import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { P as PageHeader } from "./PageHeader-5XtVJ7-o.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { b as bg } from "./newsletter-bg-DhBtcq1p.mjs";
import { b as MapPin, P as Phone, c as Mail, h as Clock } from "../_libs/lucide-react.mjs";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
function Page() {
  const [form, setForm] = reactExports.useState({
    name: "",
    email: "",
    message: ""
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PageHeader, { eyebrow: "The Atelier", title: "Come, be <em class='not-italic text-green'>draped</em>", subtitle: "Walk-ins welcome. Bridal consultations by appointment.", image: bg }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-24 bg-ivory", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-[1200px] px-6 lg:px-10 grid lg:grid-cols-2 gap-16", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-8", children: [{
        icon: MapPin,
        label: "Flagship Atelier",
        value: "24, Cathedral Road, Chennai 600086, Tamil Nadu"
      }, {
        icon: Phone,
        label: "Call us",
        value: "+91 44 4500 1986"
      }, {
        icon: Mail,
        label: "Write to us",
        value: "atelier@aarambh.in"
      }, {
        icon: Clock,
        label: "Hours",
        value: "Mon–Sat · 10:30 am to 8:30 pm"
      }].map(({
        icon: Icon,
        label,
        value
      }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-5 items-start", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-full border border-green/50 flex items-center justify-center text-green shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 18 }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] tracking-[0.32em] uppercase text-green", children: label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-serif text-xl text-foreground mt-1.5", children: value })
        ] })
      ] }, label)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: (e) => {
        e.preventDefault();
        toast.success("Thank you — we'll be in touch within 24 hours.");
        setForm({
          name: "",
          email: "",
          message: ""
        });
      }, className: "bg-sand p-10 rounded-sm space-y-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl text-maroon", children: "Send us a note" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-[10px] tracking-[0.28em] uppercase text-foreground/70", children: "Name" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { required: true, value: form.name, onChange: (e) => setForm({
            ...form,
            name: e.target.value
          }), className: "w-full mt-2 bg-transparent border-b border-maroon/30 py-3 focus:outline-none focus:border-maroon" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-[10px] tracking-[0.28em] uppercase text-foreground/70", children: "Email" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "email", required: true, value: form.email, onChange: (e) => setForm({
            ...form,
            email: e.target.value
          }), className: "w-full mt-2 bg-transparent border-b border-maroon/30 py-3 focus:outline-none focus:border-maroon" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-[10px] tracking-[0.28em] uppercase text-foreground/70", children: "Message" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { required: true, rows: 4, value: form.message, onChange: (e) => setForm({
            ...form,
            message: e.target.value
          }), className: "w-full mt-2 bg-transparent border-b border-maroon/30 py-3 focus:outline-none focus:border-maroon resize-none" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", className: "bg-maroon text-primary-foreground px-8 py-4 text-[11px] tracking-[0.32em] uppercase rounded-sm hover:bg-foreground transition-colors", children: "Send Enquiry" })
      ] })
    ] }) })
  ] });
}
export {
  Page as component
};

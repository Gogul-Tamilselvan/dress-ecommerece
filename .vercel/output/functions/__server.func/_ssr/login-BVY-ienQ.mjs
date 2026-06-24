import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { d as useNavigate, L as Link } from "../_libs/tanstack__react-router.mjs";
import { u as useAuth, l as logoImg } from "./router-BhKZ_FFZ.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { g as EyeOff, E as Eye } from "../_libs/lucide-react.mjs";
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
function LoginPage() {
  const {
    login,
    signup,
    isLoggedIn
  } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = reactExports.useState("login");
  const [showPass, setShowPass] = reactExports.useState(false);
  const [loading, setLoading] = reactExports.useState(false);
  const [form, setForm] = reactExports.useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });
  if (isLoggedIn) {
    navigate({
      to: "/account"
    });
    return null;
  }
  function handleChange(e) {
    setForm((f) => ({
      ...f,
      [e.target.name]: e.target.value
    }));
  }
  function handleSubmit(e) {
    e.preventDefault();
    if (!form.email.trim() || !form.password.trim()) {
      toast.error("Please fill in all fields");
      return;
    }
    if (mode === "signup") {
      if (!form.name.trim()) {
        toast.error("Please enter your name");
        return;
      }
      if (form.password.length < 6) {
        toast.error("Password must be at least 6 characters");
        return;
      }
      if (form.password !== form.confirmPassword) {
        toast.error("Passwords do not match");
        return;
      }
    }
    setLoading(true);
    setTimeout(() => {
      if (mode === "login") {
        const ok = login(form.email, form.password);
        if (ok) {
          toast.success("Welcome back!");
          navigate({
            to: "/account"
          });
        } else {
          toast.error("Invalid email or password");
        }
      } else {
        const ok = signup(form.name, form.email, form.password);
        if (ok) {
          toast.success("Account created! Welcome to Aarambh.");
          navigate({
            to: "/account"
          });
        } else {
          toast.error("An account with this email already exists");
        }
      }
      setLoading(false);
    }, 600);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-ivory min-h-screen flex items-center justify-center px-4 py-10 sm:py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-md", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center mb-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: logoImg, alt: "Aarambh", className: "h-16 w-auto mx-auto" }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-sm shadow-soft p-6 sm:p-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex border-b border-maroon/15 mb-7", children: ["login", "signup"].map((m) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setMode(m), className: `flex-1 pb-3 text-[11px] tracking-[0.28em] uppercase transition-colors ${mode === m ? "text-maroon border-b-2 border-maroon -mb-px" : "text-foreground/50 hover:text-foreground/80"}`, children: m === "login" ? "Sign In" : "Create Account" }, m)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [
        mode === "signup" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-[10px] tracking-[0.28em] uppercase text-foreground/60 mb-1.5", children: "Full Name" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "text", name: "name", value: form.name, onChange: handleChange, placeholder: "Your full name", className: "w-full border border-maroon/20 rounded-sm px-3 py-2.5 text-sm focus:outline-none focus:border-maroon bg-transparent" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-[10px] tracking-[0.28em] uppercase text-foreground/60 mb-1.5", children: "Email Address" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "email", name: "email", value: form.email, onChange: handleChange, placeholder: "you@example.com", className: "w-full border border-maroon/20 rounded-sm px-3 py-2.5 text-sm focus:outline-none focus:border-maroon bg-transparent" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-[10px] tracking-[0.28em] uppercase text-foreground/60 mb-1.5", children: "Password" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: showPass ? "text" : "password", name: "password", value: form.password, onChange: handleChange, placeholder: mode === "signup" ? "Min. 6 characters" : "Your password", className: "w-full border border-maroon/20 rounded-sm px-3 py-2.5 pr-10 text-sm focus:outline-none focus:border-maroon bg-transparent" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setShowPass((s) => !s), className: "absolute right-3 top-1/2 -translate-y-1/2 text-foreground/40 hover:text-foreground/70", children: showPass ? /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, { size: 15 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { size: 15 }) })
          ] })
        ] }),
        mode === "signup" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-[10px] tracking-[0.28em] uppercase text-foreground/60 mb-1.5", children: "Confirm Password" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "password", name: "confirmPassword", value: form.confirmPassword, onChange: handleChange, placeholder: "Re-enter password", className: "w-full border border-maroon/20 rounded-sm px-3 py-2.5 text-sm focus:outline-none focus:border-maroon bg-transparent" })
        ] }),
        mode === "login" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "text-[11px] text-maroon hover:underline tracking-[0.18em] uppercase", children: "Forgot password?" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", disabled: loading, className: "w-full bg-maroon text-primary-foreground py-3.5 text-[12px] tracking-[0.28em] uppercase hover:bg-foreground transition-colors rounded-sm disabled:opacity-60 disabled:cursor-not-allowed mt-2", children: loading ? "Please wait…" : mode === "login" ? "Sign In" : "Create Account" })
      ] }),
      mode === "login" && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-center text-xs text-foreground/50 mt-5", children: [
        "New to Aarambh?",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setMode("signup"), className: "text-maroon hover:underline", children: "Create an account" })
      ] }),
      mode === "signup" && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-center text-xs text-foreground/50 mt-5", children: [
        "Already have an account?",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setMode("login"), className: "text-maroon hover:underline", children: "Sign in" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-center text-[10px] text-foreground/40 mt-6 tracking-[0.18em] uppercase", children: "By continuing, you agree to our Terms & Privacy Policy" })
  ] }) });
}
export {
  LoginPage as component
};

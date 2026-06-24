import { Q as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { Q as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { c as createRouter, a as createRootRouteWithContext, u as useRouter, L as Link, O as Outlet, H as HeadContent, S as Scripts, b as createFileRoute, l as lazyRouteComponent, d as useNavigate } from "../_libs/tanstack__react-router.mjs";
import { j as jsxRuntimeExports, r as reactExports } from "../_libs/react.mjs";
import { T as Toaster$1 } from "../_libs/sonner.mjs";
import { M as Menu, S as Search, H as Heart, U as User, a as ShoppingBag, X, I as Instagram, F as Facebook, Y as Youtube, b as MapPin, P as Phone, c as Mail } from "../_libs/lucide-react.mjs";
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
const appCss = "/assets/styles-DyE3XPJQ.css";
const CART_KEY = "aarambh_cart";
function loadCart() {
  try {
    const raw = localStorage.getItem(CART_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}
function saveCart(items) {
  localStorage.setItem(CART_KEY, JSON.stringify(items));
}
const listeners$1 = /* @__PURE__ */ new Set();
function notifyAll$1() {
  listeners$1.forEach((fn) => fn());
}
function useCart() {
  const [items, setItems] = reactExports.useState(loadCart);
  reactExports.useEffect(() => {
    const refresh = () => setItems(loadCart());
    listeners$1.add(refresh);
    return () => {
      listeners$1.delete(refresh);
    };
  }, []);
  const addItem = reactExports.useCallback((product, size = "Free Size", qty = 1) => {
    setItems((prev) => {
      const idx = prev.findIndex((i) => i.product.id === product.id && i.size === size);
      let next;
      if (idx >= 0) {
        next = prev.map(
          (i, n) => n === idx ? { ...i, quantity: i.quantity + qty } : i
        );
      } else {
        next = [...prev, { product, quantity: qty, size }];
      }
      saveCart(next);
      notifyAll$1();
      return next;
    });
  }, []);
  const removeItem = reactExports.useCallback((productId, size) => {
    setItems((prev) => {
      const next = prev.filter((i) => !(i.product.id === productId && i.size === size));
      saveCart(next);
      notifyAll$1();
      return next;
    });
  }, []);
  const updateQty = reactExports.useCallback((productId, size, qty) => {
    setItems((prev) => {
      const next = qty <= 0 ? prev.filter((i) => !(i.product.id === productId && i.size === size)) : prev.map(
        (i) => i.product.id === productId && i.size === size ? { ...i, quantity: qty } : i
      );
      saveCart(next);
      notifyAll$1();
      return next;
    });
  }, []);
  const clearCart = reactExports.useCallback(() => {
    setItems([]);
    saveCart([]);
    notifyAll$1();
  }, []);
  const total = items.reduce((s, i) => s + i.product.price * i.quantity, 0);
  const count = items.reduce((s, i) => s + i.quantity, 0);
  return { items, addItem, removeItem, updateQty, clearCart, total, count };
}
const AUTH_KEY = "aarambh_user";
function loadUser() {
  try {
    const raw = localStorage.getItem(AUTH_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}
function saveUser(user) {
  if (user) {
    localStorage.setItem(AUTH_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(AUTH_KEY);
  }
}
const listeners = /* @__PURE__ */ new Set();
function notifyAll() {
  listeners.forEach((fn) => fn());
}
function useAuth() {
  const [user, setUser] = reactExports.useState(loadUser);
  reactExports.useEffect(() => {
    const refresh = () => setUser(loadUser());
    listeners.add(refresh);
    return () => {
      listeners.delete(refresh);
    };
  }, []);
  const login = reactExports.useCallback((email, password) => {
    const accounts = JSON.parse(
      localStorage.getItem("aarambh_accounts") || "{}"
    );
    const account = accounts[email.toLowerCase()];
    if (!account || account.password !== password) return false;
    saveUser(account.user);
    setUser(account.user);
    notifyAll();
    return true;
  }, []);
  const signup = reactExports.useCallback((name, email, password) => {
    const accounts = JSON.parse(
      localStorage.getItem("aarambh_accounts") || "{}"
    );
    if (accounts[email.toLowerCase()]) return false;
    const newUser = {
      id: `u_${Date.now()}`,
      name,
      email: email.toLowerCase(),
      addresses: [],
      orders: []
    };
    accounts[email.toLowerCase()] = { password, user: newUser };
    localStorage.setItem("aarambh_accounts", JSON.stringify(accounts));
    saveUser(newUser);
    setUser(newUser);
    notifyAll();
    return true;
  }, []);
  const logout = reactExports.useCallback(() => {
    saveUser(null);
    setUser(null);
    notifyAll();
  }, []);
  const updateUser = reactExports.useCallback((updates) => {
    setUser((prev) => {
      if (!prev) return prev;
      const updated = { ...prev, ...updates };
      saveUser(updated);
      const accounts = JSON.parse(
        localStorage.getItem("aarambh_accounts") || "{}"
      );
      if (accounts[prev.email]) {
        accounts[prev.email].user = updated;
        localStorage.setItem("aarambh_accounts", JSON.stringify(accounts));
      }
      notifyAll();
      return updated;
    });
  }, []);
  const addOrder = reactExports.useCallback((order) => {
    setUser((prev) => {
      if (!prev) return prev;
      const updated = { ...prev, orders: [order, ...prev.orders] };
      saveUser(updated);
      const accounts = JSON.parse(
        localStorage.getItem("aarambh_accounts") || "{}"
      );
      if (accounts[prev.email]) {
        accounts[prev.email].user = updated;
        localStorage.setItem("aarambh_accounts", JSON.stringify(accounts));
      }
      notifyAll();
      return updated;
    });
  }, []);
  return { user, login, signup, logout, updateUser, addOrder, isLoggedIn: !!user };
}
const logoImg = "/assets/logo-dcrVt1q4.png";
const navLinks = [
  { label: "New Arrivals", to: "/new-arrivals" },
  { label: "Sarees", to: "/sarees" },
  { label: "Salwars", to: "/salwars" },
  { label: "Bridal", to: "/bridal" },
  { label: "Party Wear", to: "/party-wear" },
  { label: "Wedding", to: "/wedding" },
  { label: "Contact", to: "/contact" }
];
function Navbar() {
  const [scrolled, setScrolled] = reactExports.useState(false);
  const [open, setOpen] = reactExports.useState(false);
  const { count } = useCart();
  const { isLoggedIn } = useAuth();
  const navigate = useNavigate();
  reactExports.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-maroon text-primary-foreground text-[11px] tracking-[0.32em] uppercase text-center py-2", children: [
      "Free shipping across India · Festive Edit Live · Use code ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-green", children: "UTSAV30" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "header",
      {
        className: `sticky top-0 z-50 transition-all ${scrolled ? "glass-nav shadow-soft" : "bg-ivory"}`,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto max-w-[1400px] px-6 lg:px-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between h-20", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              className: "lg:hidden p-2 -ml-2 text-maroon",
              onClick: () => setOpen(true),
              "aria-label": "Open menu",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Menu, { size: 22 })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "flex items-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: logoImg, alt: "Aarambh", className: "h-12 w-auto" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "hidden lg:flex items-center gap-7", children: navLinks.map((l) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: l.to,
              className: "text-[12px] tracking-[0.22em] uppercase text-foreground/80 hover:text-maroon transition-colors",
              activeProps: { className: "text-maroon" },
              children: l.label
            },
            l.to
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 sm:gap-3 text-foreground/80", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { "aria-label": "Search", className: "p-2 hover:text-maroon", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { size: 18 }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { "aria-label": "Wishlist", className: "p-2 hover:text-maroon hidden sm:block", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { size: 18 }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                "aria-label": "Account",
                className: "p-2 hover:text-maroon hidden sm:block",
                onClick: () => navigate({ to: isLoggedIn ? "/account" : "/login" }),
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { size: 18 })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                "aria-label": "Cart",
                className: "p-2 hover:text-maroon relative",
                onClick: () => navigate({ to: "/cart" }),
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { size: 18 }),
                  count > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute -top-0.5 -right-0.5 bg-maroon text-primary-foreground text-[10px] rounded-full w-4 h-4 flex items-center justify-center", children: count > 9 ? "9+" : count })
                ]
              }
            )
          ] })
        ] }) })
      }
    ),
    open && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-[60] bg-foreground/50 lg:hidden", onClick: () => setOpen(false), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "aside",
      {
        className: "absolute left-0 top-0 h-full w-80 max-w-[85%] bg-ivory p-7 animate-slide-in-right",
        onClick: (e) => e.stopPropagation(),
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-8", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", onClick: () => setOpen(false), children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: logoImg, alt: "Aarambh", className: "h-10 w-auto" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setOpen(false), "aria-label": "Close menu", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 20 }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "flex flex-col gap-1", children: [
            navLinks.map((l) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: l.to,
                className: "py-3 border-b border-border text-sm tracking-[0.2em] uppercase text-foreground/80",
                onClick: () => setOpen(false),
                children: l.label
              },
              l.to
            )),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: isLoggedIn ? "/account" : "/login",
                className: "py-3 border-b border-border text-sm tracking-[0.2em] uppercase text-foreground/80",
                onClick: () => setOpen(false),
                children: isLoggedIn ? "My Account" : "Login / Sign Up"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Link,
              {
                to: "/cart",
                className: "py-3 border-b border-border text-sm tracking-[0.2em] uppercase text-foreground/80 flex items-center justify-between",
                onClick: () => setOpen(false),
                children: [
                  "Cart",
                  count > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bg-maroon text-primary-foreground text-[10px] rounded-full w-5 h-5 flex items-center justify-center", children: count })
                ]
              }
            )
          ] })
        ]
      }
    ) })
  ] });
}
function Footer() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("footer", { className: "bg-sand mt-24", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-[1400px] px-6 lg:px-10 py-20 grid lg:grid-cols-12 gap-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: logoImg, alt: "Aarambh", className: "h-14 w-auto" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground/70 mt-5 leading-relaxed max-w-xs", children: "A four-decade-old atelier weaving heritage silks and modern silhouettes for the discerning Indian woman." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-3 mt-6", children: [Instagram, Facebook, Youtube].map((Icon, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "a",
          {
            href: "#",
            className: "w-9 h-9 rounded-full border border-maroon/30 flex items-center justify-center text-maroon hover:bg-maroon hover:text-primary-foreground transition-colors",
            "aria-label": "social link",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 15 })
          },
          i
        )) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "text-[11px] tracking-[0.32em] uppercase text-maroon", children: "Collections" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "mt-5 space-y-3 text-sm text-foreground/70", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/sarees", children: "Sarees" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/bridal", children: "Bridal" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/wedding", children: "Wedding" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/party-wear", children: "Party Wear" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/salwars", children: "Salwars" }) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "text-[11px] tracking-[0.32em] uppercase text-maroon", children: "Care" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "mt-5 space-y-3 text-sm text-foreground/70", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#", children: "Shipping" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#", children: "Returns" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#", children: "Sizing Guide" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#", children: "Saree Care" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#", children: "FAQs" }) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "text-[11px] tracking-[0.32em] uppercase text-maroon", children: "Flagship Store" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "mt-5 space-y-3 text-sm text-foreground/70", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 15, className: "mt-0.5 text-green shrink-0" }),
            " 24, Cathedral Road, Chennai 600086"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { size: 15, className: "mt-0.5 text-green shrink-0" }),
            " +91 44 4500 1986"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { size: 15, className: "mt-0.5 text-green shrink-0" }),
            " atelier@aarambh.in"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6 flex gap-2 flex-wrap", children: ["VISA", "MasterCard", "UPI", "RuPay", "AmEx"].map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] tracking-[0.2em] px-2.5 py-1.5 border border-maroon/20 rounded text-foreground/70", children: p }, p)) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-maroon/15", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-[1400px] px-6 lg:px-10 py-5 flex flex-col sm:flex-row justify-between gap-2 text-xs text-foreground/60", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
        "© ",
        (/* @__PURE__ */ new Date()).getFullYear(),
        " Aarambh Couture. All rights reserved."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Crafted with care in Tamil Nadu" })
    ] }) })
  ] });
}
const Toaster = ({ ...props }) => {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Toaster$1,
    {
      className: "toaster group",
      toastOptions: {
        classNames: {
          toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
          description: "group-[.toast]:text-muted-foreground",
          actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
          cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
        }
      },
      ...props
    }
  );
};
function NotFoundComponent() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-7xl font-bold text-foreground", children: "404" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-4 text-xl font-semibold text-foreground", children: "Page not found" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "The page you're looking for doesn't exist or has been moved." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Link,
      {
        to: "/",
        className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
        children: "Go home"
      }
    ) })
  ] }) });
}
function ErrorComponent({ error, reset }) {
  console.error(error);
  const router2 = useRouter();
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-semibold tracking-tight text-foreground", children: "This page didn't load" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "Something went wrong on our end. You can try refreshing or head back home." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 flex flex-wrap justify-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: () => {
            router2.invalidate();
            reset();
          },
          className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
          children: "Try again"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "a",
        {
          href: "/",
          className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
          children: "Go home"
        }
      )
    ] })
  ] }) });
}
const Route$e = createRootRouteWithContext()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Aarambh Couture — Premium Tamil Nadu Silk Sarees, Bridal & Festive Wear" },
      { name: "description", content: "Aarambh — a Chennai-born couture house weaving heirloom Kanchipuram silks, bridal lehengas, designer salwars, and festive Indian wear since 1986." },
      { name: "author", content: "Aarambh Couture" },
      { property: "og:title", content: "Aarambh Couture — Tamil Nadu Silk, Bridal & Festive Wear" },
      { property: "og:description", content: "Heirloom Kanchipuram silks, bridal lehengas, and festive Indian wear, hand-finished in our Chennai atelier." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:site", content: "@Lovable" }
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss
      },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600&display=swap"
      }
    ]
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent
});
function RootShell({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("html", { lang: "en", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("head", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(HeadContent, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("body", { children: [
      children,
      /* @__PURE__ */ jsxRuntimeExports.jsx(Scripts, {})
    ] })
  ] });
}
function RootComponent() {
  const { queryClient } = Route$e.useRouteContext();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(QueryClientProvider, { client: queryClient, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-ivory min-h-screen flex flex-col", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Navbar, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "flex-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Footer, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Toaster, { position: "bottom-right" })
  ] }) });
}
const $$splitComponentImporter$d = () => import("./wedding-DlWA1BGD.mjs");
const Route$d = createFileRoute("/wedding")({
  head: () => ({
    meta: [{
      title: "Wedding Collection · Reception & Festive — Aarambh"
    }, {
      name: "description",
      content: "Reception lehengas, festive silks and ceremony-ready ensembles — every event in the week, beautifully dressed."
    }, {
      property: "og:title",
      content: "Wedding Collection — Aarambh Couture"
    }, {
      property: "og:description",
      content: "Reception lehengas and festive silks for the entire wedding week."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$d, "component")
});
const $$splitComponentImporter$c = () => import("./sarees-EecasP3x.mjs");
const Route$c = createFileRoute("/sarees")({
  head: () => ({
    meta: [{
      title: "Sarees · Kanchipuram, Cotton & Half Sarees — Aarambh Couture"
    }, {
      name: "description",
      content: "Shop heirloom Kanchipuram silks, hand-loom Chettinad cotton sarees and traditional Tamil Nadu half sarees from Aarambh's Chennai atelier."
    }, {
      property: "og:title",
      content: "Sarees — Aarambh Couture"
    }, {
      property: "og:description",
      content: "Heirloom silk and cotton sarees, hand-finished in Tamil Nadu."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$c, "component")
});
const $$splitComponentImporter$b = () => import("./salwars-qc55bW7T.mjs");
const Route$b = createFileRoute("/salwars")({
  head: () => ({
    meta: [{
      title: "Designer Salwars & Kurti Sets — Aarambh Couture"
    }, {
      name: "description",
      content: "Designer salwar suits and kurti sets in georgette, cotton and crepe — soft palettes, rich embroidery."
    }, {
      property: "og:title",
      content: "Salwars — Aarambh Couture"
    }, {
      property: "og:description",
      content: "Designer salwars and kurtis from Aarambh."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$b, "component")
});
const $$splitComponentImporter$a = () => import("./party-wear-K-r-P-78.mjs");
const Route$a = createFileRoute("/party-wear")({
  head: () => ({
    meta: [{
      title: "Party Wear · Gowns & Indo-Western — Aarambh Couture"
    }, {
      name: "description",
      content: "Sequin gowns, saree-gown hybrids and indo-western silhouettes for cocktails, sangeets and evening occasions."
    }, {
      property: "og:title",
      content: "Party Wear — Aarambh Couture"
    }, {
      property: "og:description",
      content: "Sequin gowns and indo-western silhouettes for evening occasions."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$a, "component")
});
const $$splitComponentImporter$9 = () => import("./order-success-mHcG2SyU.mjs");
const Route$9 = createFileRoute("/order-success")({
  component: lazyRouteComponent($$splitComponentImporter$9, "component")
});
const $$splitComponentImporter$8 = () => import("./new-arrivals-Bu2vfd5_.mjs");
const Route$8 = createFileRoute("/new-arrivals")({
  head: () => ({
    meta: [{
      title: "New Arrivals — Aarambh Couture"
    }, {
      name: "description",
      content: "This week's atelier arrivals — limited weaves, new colour stories, hand-finished in Chennai."
    }, {
      property: "og:title",
      content: "New Arrivals — Aarambh Couture"
    }, {
      property: "og:description",
      content: "This week's new pieces from the Aarambh atelier."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
const $$splitComponentImporter$7 = () => import("./login-BVY-ienQ.mjs");
const Route$7 = createFileRoute("/login")({
  component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
const $$splitComponentImporter$6 = () => import("./contact-qi38CehD.mjs");
const Route$6 = createFileRoute("/contact")({
  head: () => ({
    meta: [{
      title: "Contact · Visit Our Chennai Atelier — Aarambh"
    }, {
      name: "description",
      content: "Visit Aarambh's flagship atelier on Cathedral Road, Chennai. Bridal consults by appointment."
    }, {
      property: "og:title",
      content: "Contact — Aarambh Couture"
    }, {
      property: "og:description",
      content: "Visit the Aarambh atelier on Cathedral Road, Chennai."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
const $$splitComponentImporter$5 = () => import("./checkout-CBuKl5Nv.mjs");
const Route$5 = createFileRoute("/checkout")({
  component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
const $$splitComponentImporter$4 = () => import("./cart-DbKelK26.mjs");
const Route$4 = createFileRoute("/cart")({
  component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
const $$splitComponentImporter$3 = () => import("./bridal-D3djQd4f.mjs");
const Route$3 = createFileRoute("/bridal")({
  head: () => ({
    meta: [{
      title: "Bridal Collection · Heirloom Sarees & Lehengas — Aarambh"
    }, {
      name: "description",
      content: "Heirloom bridal sarees and lehengas — hand-zari, pearl jaal, and temple borders for the most important day."
    }, {
      property: "og:title",
      content: "Bridal — Aarambh Couture"
    }, {
      property: "og:description",
      content: "Heirloom bridal sarees and lehengas from Aarambh."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
const $$splitComponentImporter$2 = () => import("./account-DQ8JAsnC.mjs");
const Route$2 = createFileRoute("/account")({
  component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
const $$splitComponentImporter$1 = () => import("./index-DqIjIgCQ.mjs");
const Route$1 = createFileRoute("/")({
  component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
const $$splitComponentImporter = () => import("./product._id-B9WjudMT.mjs");
const Route = createFileRoute("/product/$id")({
  component: lazyRouteComponent($$splitComponentImporter, "component")
});
const WeddingRoute = Route$d.update({
  id: "/wedding",
  path: "/wedding",
  getParentRoute: () => Route$e
});
const SareesRoute = Route$c.update({
  id: "/sarees",
  path: "/sarees",
  getParentRoute: () => Route$e
});
const SalwarsRoute = Route$b.update({
  id: "/salwars",
  path: "/salwars",
  getParentRoute: () => Route$e
});
const PartyWearRoute = Route$a.update({
  id: "/party-wear",
  path: "/party-wear",
  getParentRoute: () => Route$e
});
const OrderSuccessRoute = Route$9.update({
  id: "/order-success",
  path: "/order-success",
  getParentRoute: () => Route$e
});
const NewArrivalsRoute = Route$8.update({
  id: "/new-arrivals",
  path: "/new-arrivals",
  getParentRoute: () => Route$e
});
const LoginRoute = Route$7.update({
  id: "/login",
  path: "/login",
  getParentRoute: () => Route$e
});
const ContactRoute = Route$6.update({
  id: "/contact",
  path: "/contact",
  getParentRoute: () => Route$e
});
const CheckoutRoute = Route$5.update({
  id: "/checkout",
  path: "/checkout",
  getParentRoute: () => Route$e
});
const CartRoute = Route$4.update({
  id: "/cart",
  path: "/cart",
  getParentRoute: () => Route$e
});
const BridalRoute = Route$3.update({
  id: "/bridal",
  path: "/bridal",
  getParentRoute: () => Route$e
});
const AccountRoute = Route$2.update({
  id: "/account",
  path: "/account",
  getParentRoute: () => Route$e
});
const IndexRoute = Route$1.update({
  id: "/",
  path: "/",
  getParentRoute: () => Route$e
});
const ProductIdRoute = Route.update({
  id: "/product/$id",
  path: "/product/$id",
  getParentRoute: () => Route$e
});
const rootRouteChildren = {
  IndexRoute,
  AccountRoute,
  BridalRoute,
  CartRoute,
  CheckoutRoute,
  ContactRoute,
  LoginRoute,
  NewArrivalsRoute,
  OrderSuccessRoute,
  PartyWearRoute,
  SalwarsRoute,
  SareesRoute,
  WeddingRoute,
  ProductIdRoute
};
const routeTree = Route$e._addFileChildren(rootRouteChildren)._addFileTypes();
const getRouter = () => {
  const queryClient = new QueryClient();
  const router2 = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0
  });
  return router2;
};
const router = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  getRouter
}, Symbol.toStringTag, { value: "Module" }));
export {
  Route as R,
  useCart as a,
  logoImg as l,
  router as r,
  useAuth as u
};

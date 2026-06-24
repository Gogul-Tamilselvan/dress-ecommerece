import { useEffect, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Search, Heart, ShoppingBag, User, Menu, X } from "lucide-react";
import { useCart } from "@/store/cart";
import { useAuth } from "@/store/auth";
import logoImg from "@/assets/logo.png";

const navLinks = [
  { label: "New Arrivals", to: "/new-arrivals" },
  { label: "Sarees", to: "/sarees" },
  { label: "Salwars", to: "/salwars" },
  { label: "Bridal", to: "/bridal" },
  { label: "Party Wear", to: "/party-wear" },
  { label: "Wedding", to: "/wedding" },
  { label: "Contact", to: "/contact" },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { count } = useCart();
  const { isLoggedIn } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* announcement strip */}
      <div className="bg-maroon text-primary-foreground text-[11px] tracking-[0.32em] uppercase text-center py-2">
        Free shipping across India · Festive Edit Live · Use code <span className="text-green">UTSAV30</span>
      </div>

      <header
        className={`sticky top-0 z-50 transition-all ${
          scrolled ? "glass-nav shadow-soft" : "bg-ivory"
        }`}
      >
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <div className="flex items-center justify-between h-20">
            <button
              className="lg:hidden p-2 -ml-2 text-maroon"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={22} />
            </button>

            <Link to="/" className="flex items-center">
              <img src={logoImg} alt="Aarambh" className="h-12 w-auto" />
            </Link>

            <nav className="hidden lg:flex items-center gap-7">
              {navLinks.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  className="text-[12px] tracking-[0.22em] uppercase text-foreground/80 hover:text-maroon transition-colors"
                  activeProps={{ className: "text-maroon" }}
                >
                  {l.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-1 sm:gap-3 text-foreground/80">
              <button aria-label="Search" className="p-2 hover:text-maroon">
                <Search size={18} />
              </button>
              <button aria-label="Wishlist" className="p-2 hover:text-maroon hidden sm:block">
                <Heart size={18} />
              </button>
              <button
                aria-label="Account"
                className="p-2 hover:text-maroon hidden sm:block"
                onClick={() => navigate({ to: isLoggedIn ? "/account" : "/login" })}
              >
                <User size={18} />
              </button>
              <button
                aria-label="Cart"
                className="p-2 hover:text-maroon relative"
                onClick={() => navigate({ to: "/cart" })}
              >
                <ShoppingBag size={18} />
                {count > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-maroon text-primary-foreground text-[10px] rounded-full w-4 h-4 flex items-center justify-center">
                    {count > 9 ? "9+" : count}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-[60] bg-foreground/50 lg:hidden" onClick={() => setOpen(false)}>
          <aside
            className="absolute left-0 top-0 h-full w-80 max-w-[85%] bg-ivory p-7 animate-slide-in-right"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-8">
              <Link to="/" onClick={() => setOpen(false)}>
                <img src={logoImg} alt="Aarambh" className="h-10 w-auto" />
              </Link>
              <button onClick={() => setOpen(false)} aria-label="Close menu">
                <X size={20} />
              </button>
            </div>
            <nav className="flex flex-col gap-1">
              {navLinks.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  className="py-3 border-b border-border text-sm tracking-[0.2em] uppercase text-foreground/80"
                  onClick={() => setOpen(false)}
                >
                  {l.label}
                </Link>
              ))}
              <Link
                to={isLoggedIn ? "/account" : "/login"}
                className="py-3 border-b border-border text-sm tracking-[0.2em] uppercase text-foreground/80"
                onClick={() => setOpen(false)}
              >
                {isLoggedIn ? "My Account" : "Login / Sign Up"}
              </Link>
              <Link
                to="/cart"
                className="py-3 border-b border-border text-sm tracking-[0.2em] uppercase text-foreground/80 flex items-center justify-between"
                onClick={() => setOpen(false)}
              >
                Cart
                {count > 0 && (
                  <span className="bg-maroon text-primary-foreground text-[10px] rounded-full w-5 h-5 flex items-center justify-center">
                    {count}
                  </span>
                )}
              </Link>
            </nav>
          </aside>
        </div>
      )}
    </>
  );
}

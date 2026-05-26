import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, Youtube, Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-sand mt-24">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-20 grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4">
          <div className="font-display text-4xl text-maroon">Aarambh</div>
          <p className="text-[11px] tracking-[0.4em] uppercase text-gold mt-1">
            Couture · Tamil Nadu
          </p>
          <p className="text-sm text-foreground/70 mt-5 leading-relaxed max-w-xs">
            A four-decade-old atelier weaving heritage silks and modern silhouettes for
            the discerning Indian woman.
          </p>
          <div className="flex gap-3 mt-6">
            {[Instagram, Facebook, Youtube].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="w-9 h-9 rounded-full border border-maroon/30 flex items-center justify-center text-maroon hover:bg-maroon hover:text-primary-foreground transition-colors"
                aria-label="social link"
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2">
          <h4 className="text-[11px] tracking-[0.32em] uppercase text-maroon">Collections</h4>
          <ul className="mt-5 space-y-3 text-sm text-foreground/70">
            <li><Link to="/sarees">Sarees</Link></li>
            <li><Link to="/bridal">Bridal</Link></li>
            <li><Link to="/wedding">Wedding</Link></li>
            <li><Link to="/party-wear">Party Wear</Link></li>
            <li><Link to="/salwars">Salwars</Link></li>
          </ul>
        </div>

        <div className="lg:col-span-2">
          <h4 className="text-[11px] tracking-[0.32em] uppercase text-maroon">Care</h4>
          <ul className="mt-5 space-y-3 text-sm text-foreground/70">
            <li><a href="#">Shipping</a></li>
            <li><a href="#">Returns</a></li>
            <li><a href="#">Sizing Guide</a></li>
            <li><a href="#">Saree Care</a></li>
            <li><a href="#">FAQs</a></li>
          </ul>
        </div>

        <div className="lg:col-span-4">
          <h4 className="text-[11px] tracking-[0.32em] uppercase text-maroon">Flagship Store</h4>
          <ul className="mt-5 space-y-3 text-sm text-foreground/70">
            <li className="flex gap-3"><MapPin size={15} className="mt-0.5 text-gold shrink-0" /> 24, Cathedral Road, Chennai 600086</li>
            <li className="flex gap-3"><Phone size={15} className="mt-0.5 text-gold shrink-0" /> +91 44 4500 1986</li>
            <li className="flex gap-3"><Mail size={15} className="mt-0.5 text-gold shrink-0" /> atelier@aarambh.in</li>
          </ul>
          <div className="mt-6 flex gap-2 flex-wrap">
            {["VISA", "MasterCard", "UPI", "RuPay", "AmEx"].map((p) => (
              <span key={p} className="text-[10px] tracking-[0.2em] px-2.5 py-1.5 border border-maroon/20 rounded text-foreground/70">
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-maroon/15">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-5 flex flex-col sm:flex-row justify-between gap-2 text-xs text-foreground/60">
          <span>© {new Date().getFullYear()} Aarambh Couture. All rights reserved.</span>
          <span>Crafted with care in Tamil Nadu</span>
        </div>
      </div>
    </footer>
  );
}
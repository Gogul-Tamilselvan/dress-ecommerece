import { Truck, RotateCcw, Sparkles, ShieldCheck } from "lucide-react";

const items = [
  { icon: Truck, title: "Free Shipping", sub: "Across India on all orders" },
  { icon: RotateCcw, title: "Easy Returns", sub: "7-day exchange policy" },
  { icon: Sparkles, title: "Premium Fabrics", sub: "Pure silks, certified weaves" },
  { icon: ShieldCheck, title: "Secure Payments", sub: "UPI · Cards · Net Banking" },
];

export function TrustFeatures() {
  return (
    <section className="bg-ivory py-16">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 grid grid-cols-2 md:grid-cols-4 gap-px bg-maroon/15">
        {items.map(({ icon: Icon, title, sub }) => (
          <div key={title} className="bg-ivory p-7 flex items-start gap-4">
            <div className="w-12 h-12 rounded-full border border-green/50 flex items-center justify-center text-green shrink-0">
              <Icon size={18} />
            </div>
            <div>
              <h3 className="font-serif text-base text-maroon">{title}</h3>
              <p className="text-xs text-foreground/60 mt-1">{sub}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

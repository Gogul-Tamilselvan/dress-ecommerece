import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { CheckCircle2, Package, Truck, MapPin } from "lucide-react";
import { type Order } from "@/store/auth";
import { formatINR } from "@/data/products";

export const Route = createFileRoute("/order-success")({
  component: OrderSuccessPage,
});

function OrderSuccessPage() {
  const [order, setOrder] = useState<Order | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("aarambh_last_order");
      if (raw) setOrder(JSON.parse(raw));
    } catch {
      // ignore
    }
  }, []);

  return (
    <div className="bg-ivory min-h-screen">
      <div className="mx-auto max-w-[680px] px-4 sm:px-6 py-12 sm:py-16 text-center">

        {/* Success icon */}
        <div className="flex justify-center mb-5">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-maroon/10 flex items-center justify-center">
            <CheckCircle2 size={34} className="text-maroon sm:hidden" />
            <CheckCircle2 size={40} className="text-maroon hidden sm:block" />
          </div>
        </div>

        <span className="text-[11px] tracking-[0.4em] uppercase text-green">Order Confirmed</span>
        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground mt-3 leading-tight">
          Thank you for your order!
        </h1>
        <p className="text-foreground/60 mt-3 leading-relaxed text-sm sm:text-base">
          Your order has been placed successfully. We'll send you a confirmation shortly.
        </p>

        {order && (
          <>
            {/* Order card */}
            <div className="mt-7 bg-white rounded-sm shadow-soft p-4 sm:p-6 text-left">
              <div className="flex items-start justify-between mb-4 gap-3">
                <div className="min-w-0">
                  <p className="text-[10px] tracking-[0.3em] uppercase text-foreground/50">Order ID</p>
                  <p className="font-medium text-foreground mt-0.5 text-sm break-all">{order.id}</p>
                </div>
                <span className="shrink-0 text-[10px] tracking-[0.22em] uppercase bg-maroon/10 text-maroon px-2.5 py-1.5 rounded-sm">
                  {order.status}
                </span>
              </div>

              {/* Items */}
              <div className="space-y-3 border-t border-maroon/10 pt-4">
                {order.items.map((item) => (
                  <div key={`${item.productId}-${item.size}`} className="flex gap-3">
                    <img
                      src={item.productImage}
                      alt={item.productName}
                      className="w-12 sm:w-14 rounded-sm bg-sand object-cover shrink-0"
                      style={{ height: "4rem" }}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-foreground leading-snug line-clamp-2">{item.productName}</p>
                      <p className="text-xs text-foreground/50 mt-0.5">Size: {item.size} · Qty: {item.quantity}</p>
                      <p className="text-sm text-maroon font-medium mt-0.5">{formatINR(item.price * item.quantity)}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Total */}
              <div className="border-t border-maroon/10 mt-4 pt-4 flex justify-between">
                <span className="text-sm text-foreground/70">Order Total</span>
                <span className="font-serif text-lg text-maroon">{formatINR(order.total)}</span>
              </div>
            </div>

            {/* Delivery address */}
            <div className="mt-3 bg-white rounded-sm shadow-soft p-4 sm:p-5 text-left">
              <div className="flex items-center gap-2 mb-2.5">
                <MapPin size={14} className="text-green shrink-0" />
                <p className="text-[11px] tracking-[0.28em] uppercase text-foreground/60">Delivery Address</p>
              </div>
              <p className="text-sm text-foreground/80">
                {order.address.line1}{order.address.line2 ? `, ${order.address.line2}` : ""}
              </p>
              <p className="text-sm text-foreground/80">
                {order.address.city}, {order.address.state} – {order.address.pincode}
              </p>
            </div>

            {/* Order timeline */}
            <div className="mt-3 bg-white rounded-sm shadow-soft p-4 sm:p-5">
              <div className="flex items-start justify-between relative">
                <div className="absolute left-5 right-5 top-5 h-px bg-maroon/15 z-0" />
                {[
                  { icon: CheckCircle2, label: "Confirmed", done: true },
                  { icon: Package, label: "Packed", done: false },
                  { icon: Truck, label: "Shipped", done: false },
                  { icon: MapPin, label: "Delivered", done: false },
                ].map(({ icon: Icon, label, done }) => (
                  <div key={label} className="flex flex-col items-center gap-1.5 z-10 flex-1">
                    <div className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center ${done ? "bg-maroon text-primary-foreground" : "bg-sand text-foreground/40"}`}>
                      <Icon size={15} />
                    </div>
                    <p className={`text-[9px] sm:text-[10px] tracking-[0.15em] sm:tracking-[0.2em] uppercase text-center ${done ? "text-maroon" : "text-foreground/40"}`}>
                      {label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center mt-8 sm:mt-10">
          <Link
            to="/"
            className="bg-maroon text-primary-foreground px-7 py-3.5 text-[12px] tracking-[0.28em] uppercase hover:bg-foreground transition-colors rounded-sm"
          >
            Continue Shopping
          </Link>
          <Link
            to="/account"
            className="border border-maroon text-maroon px-7 py-3.5 text-[12px] tracking-[0.28em] uppercase hover:bg-maroon hover:text-primary-foreground transition-colors rounded-sm"
          >
            View My Orders
          </Link>
        </div>
      </div>
    </div>
  );
}

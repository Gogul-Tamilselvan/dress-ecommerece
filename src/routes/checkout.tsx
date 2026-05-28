import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ChevronRight, Lock, ChevronDown, ChevronUp } from "lucide-react";
import { useCart } from "@/store/cart";
import { useAuth, type Address, type Order } from "@/store/auth";
import { formatINR } from "@/data/products";
import { toast } from "sonner";

export const Route = createFileRoute("/checkout")({
  component: CheckoutPage,
});

type Step = "address" | "payment";

const PAYMENT_METHODS = [
  { id: "upi", label: "UPI" },
  { id: "card", label: "Credit / Debit Card" },
  { id: "netbanking", label: "Net Banking" },
  { id: "cod", label: "Cash on Delivery" },
];

function CheckoutPage() {
  const { items, total, count, clearCart } = useCart();
  const { user, addOrder } = useAuth();
  const navigate = useNavigate();

  const [step, setStep] = useState<Step>("address");
  const [paymentMethod, setPaymentMethod] = useState("upi");
  const [placing, setPlacing] = useState(false);
  const [summaryOpen, setSummaryOpen] = useState(false);

  const [form, setForm] = useState({
    name: user?.name ?? "",
    email: user?.email ?? "",
    phone: user?.phone ?? "",
    line1: "",
    line2: "",
    city: "",
    state: "",
    pincode: "",
  });

  const shipping = total >= 999 ? 0 : 99;
  const grandTotal = total + shipping;

  if (count === 0) {
    navigate({ to: "/cart" });
    return null;
  }

  function handleFormChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  function validateAddress() {
    const required = ["name", "email", "phone", "line1", "city", "state", "pincode"] as const;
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

    const address: Address = {
      id: `addr_${Date.now()}`,
      label: "Delivery Address",
      line1: form.line1,
      line2: form.line2,
      city: form.city,
      state: form.state,
      pincode: form.pincode,
    };

    const order: Order = {
      id: `ORD${Date.now()}`,
      date: new Date().toISOString(),
      items: items.map((i) => ({
        productId: i.product.id,
        productName: i.product.name,
        productImage: i.product.image,
        size: i.size,
        quantity: i.quantity,
        price: i.product.price,
      })),
      total: grandTotal,
      status: "Processing",
      address,
    };

    setTimeout(() => {
      if (user) addOrder(order);
      localStorage.setItem("aarambh_last_order", JSON.stringify(order));
      clearCart();
      setPlacing(false);
      navigate({ to: "/order-success" });
    }, 1500);
  }

  return (
    <div className="bg-ivory min-h-screen">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10 py-8 sm:py-12">
        <h1 className="font-display text-3xl sm:text-4xl text-foreground mb-2">Checkout</h1>

        {/* Steps indicator */}
        <div className="flex items-center gap-3 mb-7 sm:mb-10 text-[11px] tracking-[0.28em] uppercase">
          <span className={step === "address" ? "text-maroon font-medium" : "text-foreground/40"}>
            1. Delivery
          </span>
          <ChevronRight size={12} className="text-foreground/30" />
          <span className={step === "payment" ? "text-maroon font-medium" : "text-foreground/40"}>
            2. Payment
          </span>
        </div>

        {/* Mobile order summary accordion */}
        <div className="lg:hidden mb-5">
          <button
            onClick={() => setSummaryOpen((o) => !o)}
            className="w-full flex items-center justify-between bg-white rounded-sm p-4 shadow-soft text-sm"
          >
            <span className="text-foreground/70">
              Order summary · <span className="text-maroon font-medium">{formatINR(grandTotal)}</span>
            </span>
            {summaryOpen ? <ChevronUp size={16} className="text-foreground/50" /> : <ChevronDown size={16} className="text-foreground/50" />}
          </button>
          {summaryOpen && (
            <div className="bg-white rounded-sm shadow-soft px-4 pb-4 mt-0.5">
              <OrderSummaryContent items={items} total={total} shipping={shipping} grandTotal={grandTotal} />
            </div>
          )}
        </div>

        <div className="grid lg:grid-cols-3 gap-8 lg:gap-10">
          {/* Left: form */}
          <div className="lg:col-span-2">
            {step === "address" && (
              <div className="bg-white rounded-sm p-5 sm:p-6 shadow-soft">
                <h2 className="font-serif text-xl text-foreground mb-5">Delivery Details</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Full Name" name="name" value={form.name} onChange={handleFormChange} />
                  <Field label="Email" name="email" type="email" value={form.email} onChange={handleFormChange} />
                  <Field label="Phone" name="phone" type="tel" value={form.phone} onChange={handleFormChange} placeholder="10-digit mobile number" />
                  <Field label="Address Line 1" name="line1" value={form.line1} onChange={handleFormChange} className="sm:col-span-2" />
                  <Field label="Address Line 2 (optional)" name="line2" value={form.line2} onChange={handleFormChange} className="sm:col-span-2" />
                  <Field label="City" name="city" value={form.city} onChange={handleFormChange} />
                  <Field label="State" name="state" value={form.state} onChange={handleFormChange} />
                  <Field label="Pincode" name="pincode" value={form.pincode} onChange={handleFormChange} placeholder="6-digit pincode" />
                </div>
                <button
                  onClick={() => { if (validateAddress()) setStep("payment"); }}
                  className="mt-6 w-full bg-maroon text-primary-foreground py-4 text-[12px] tracking-[0.28em] uppercase flex items-center justify-center gap-2 hover:bg-foreground transition-colors rounded-sm"
                >
                  Continue to Payment <ChevronRight size={14} />
                </button>
              </div>
            )}

            {step === "payment" && (
              <div className="bg-white rounded-sm p-5 sm:p-6 shadow-soft">
                <div className="flex items-center justify-between mb-5">
                  <h2 className="font-serif text-xl text-foreground">Payment Method</h2>
                  <button
                    onClick={() => setStep("address")}
                    className="text-[11px] tracking-[0.22em] uppercase text-maroon hover:underline"
                  >
                    Edit
                  </button>
                </div>

                {/* Address summary */}
                <div className="bg-sand rounded-sm p-3 sm:p-4 mb-5 text-sm text-foreground/70">
                  <p className="font-medium text-foreground">{form.name}</p>
                  <p>{form.line1}{form.line2 ? `, ${form.line2}` : ""}</p>
                  <p>{form.city}, {form.state} – {form.pincode}</p>
                  <p>{form.phone}</p>
                </div>

                <div className="space-y-2.5">
                  {PAYMENT_METHODS.map((m) => (
                    <label
                      key={m.id}
                      className={`flex items-center gap-3 p-3.5 sm:p-4 border rounded-sm cursor-pointer transition-colors ${
                        paymentMethod === m.id ? "border-maroon bg-maroon/5" : "border-maroon/20 hover:border-maroon/40"
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment"
                        value={m.id}
                        checked={paymentMethod === m.id}
                        onChange={() => setPaymentMethod(m.id)}
                        className="accent-maroon"
                      />
                      <span className="text-sm text-foreground/80">{m.label}</span>
                    </label>
                  ))}
                </div>

                {paymentMethod === "card" && (
                  <div className="mt-4 grid sm:grid-cols-2 gap-4">
                    <Field label="Card Number" name="cardNumber" value="" onChange={() => {}} placeholder="1234 5678 9012 3456" className="sm:col-span-2" />
                    <Field label="Name on Card" name="cardName" value="" onChange={() => {}} />
                    <div className="grid grid-cols-2 gap-3">
                      <Field label="Expiry" name="expiry" value="" onChange={() => {}} placeholder="MM/YY" />
                      <Field label="CVV" name="cvv" value="" onChange={() => {}} placeholder="•••" />
                    </div>
                  </div>
                )}

                {paymentMethod === "upi" && (
                  <div className="mt-4">
                    <Field label="UPI ID" name="upiId" value="" onChange={() => {}} placeholder="yourname@upi" />
                  </div>
                )}

                <button
                  onClick={handlePlaceOrder}
                  disabled={placing}
                  className="mt-6 w-full bg-maroon text-primary-foreground py-4 text-[12px] tracking-[0.28em] uppercase flex items-center justify-center gap-2 hover:bg-foreground transition-colors rounded-sm disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  <Lock size={13} />
                  {placing ? "Placing Order…" : `Place Order · ${formatINR(grandTotal)}`}
                </button>
                <p className="text-center text-[10px] text-foreground/40 mt-3 tracking-[0.18em] uppercase">
                  Secured by 256-bit SSL encryption
                </p>
              </div>
            )}
          </div>

          {/* Right: sticky summary — desktop only */}
          <div className="hidden lg:block lg:col-span-1">
            <div className="bg-white rounded-sm p-6 shadow-soft sticky top-28">
              <h2 className="font-serif text-xl text-foreground mb-5">Order Summary</h2>
              <OrderSummaryContent items={items} total={total} shipping={shipping} grandTotal={grandTotal} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function OrderSummaryContent({
  items,
  total,
  shipping,
  grandTotal,
}: {
  items: ReturnType<typeof useCart>["items"];
  total: number;
  shipping: number;
  grandTotal: number;
}) {
  return (
    <>
      <div className="space-y-4 max-h-64 overflow-y-auto pr-1">
        {items.map(({ product, quantity, size }) => (
          <div key={`${product.id}-${size}`} className="flex gap-3">
            <img
              src={product.image}
              alt={product.name}
              className="w-14 rounded-sm bg-sand object-cover shrink-0"
              style={{ height: "4.5rem" }}
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm text-foreground leading-snug line-clamp-2">{product.name}</p>
              <p className="text-xs text-foreground/50 mt-0.5">Size: {size} · Qty: {quantity}</p>
              <p className="text-sm text-maroon font-medium mt-1">{formatINR(product.price * quantity)}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="border-t border-maroon/15 mt-4 pt-4 space-y-2 text-sm">
        <div className="flex justify-between text-foreground/70">
          <span>Subtotal</span><span>{formatINR(total)}</span>
        </div>
        <div className="flex justify-between text-foreground/70">
          <span>Shipping</span>
          <span className={shipping === 0 ? "text-maroon" : ""}>{shipping === 0 ? "Free" : formatINR(shipping)}</span>
        </div>
        <div className="flex justify-between font-medium text-base pt-2 border-t border-maroon/10">
          <span>Total</span>
          <span className="text-maroon font-serif text-lg">{formatINR(grandTotal)}</span>
        </div>
      </div>
    </>
  );
}

function Field({
  label,
  name,
  value,
  onChange,
  type = "text",
  placeholder,
  className = "",
}: {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: string;
  placeholder?: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <label className="block text-[10px] tracking-[0.28em] uppercase text-foreground/60 mb-1.5">
        {label}
      </label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full border border-maroon/20 rounded-sm px-3 py-2.5 text-sm focus:outline-none focus:border-maroon bg-transparent text-foreground placeholder:text-foreground/30"
      />
    </div>
  );
}

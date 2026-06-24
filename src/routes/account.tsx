import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useState } from "react";
import { User, Package, MapPin, LogOut, ChevronRight, Edit2, Check, X } from "lucide-react";
import { useAuth } from "@/store/auth";
import { formatINR } from "@/data/products";
import { toast } from "sonner";

export const Route = createFileRoute("/account")({
  component: AccountPage,
});

type Tab = "profile" | "orders" | "addresses";

const TAB_CONFIG = [
  { id: "profile" as Tab, icon: User, label: "Profile" },
  { id: "orders" as Tab, icon: Package, label: "My Orders" },
  { id: "addresses" as Tab, icon: MapPin, label: "Addresses" },
];

function AccountPage() {
  const { user, logout, isLoggedIn } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState<Tab>("profile");

  if (!isLoggedIn) {
    navigate({ to: "/login" });
    return null;
  }

  function handleLogout() {
    logout();
    toast.success("Signed out successfully");
    navigate({ to: "/" });
  }

  return (
    <div className="bg-ivory min-h-screen">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10 py-8 sm:py-12">

        {/* Header */}
        <div className="flex items-start sm:items-center justify-between mb-7 sm:mb-10 gap-3">
          <div>
            <span className="text-[11px] tracking-[0.38em] uppercase text-green">My Account</span>
            <h1 className="font-display text-3xl sm:text-4xl text-foreground mt-1">
              Welcome, {user!.name.split(" ")[0]}
            </h1>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-1.5 text-[11px] tracking-[0.22em] uppercase text-foreground/60 hover:text-maroon transition-colors shrink-0 mt-1"
          >
            <LogOut size={14} /> <span className="hidden sm:inline">Sign Out</span>
          </button>
        </div>

        {/* Mobile tab bar — horizontal scroll */}
        <div className="flex lg:hidden gap-1 mb-6 bg-white rounded-sm shadow-soft p-1 overflow-x-auto">
          {TAB_CONFIG.map(({ id, icon: Icon, label }) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={`flex-1 min-w-[90px] flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-sm text-xs tracking-[0.18em] uppercase transition-colors whitespace-nowrap ${
                tab === id ? "bg-maroon text-primary-foreground" : "text-foreground/60 hover:text-maroon"
              }`}
            >
              <Icon size={13} /> {label}
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-4 gap-6 lg:gap-8">

          {/* Desktop sidebar */}
          <div className="hidden lg:block lg:col-span-1">
            <nav className="bg-white rounded-sm shadow-soft overflow-hidden">
              {TAB_CONFIG.map(({ id, icon: Icon, label }) => (
                <button
                  key={id}
                  onClick={() => setTab(id)}
                  className={`w-full flex items-center justify-between px-5 py-4 text-sm transition-colors border-b border-maroon/10 last:border-0 ${
                    tab === id ? "bg-maroon/5 text-maroon" : "text-foreground/70 hover:bg-sand"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon size={15} />
                    {label}
                  </span>
                  <ChevronRight size={13} className="text-foreground/30" />
                </button>
              ))}
            </nav>
          </div>

          {/* Content */}
          <div className="lg:col-span-3">
            {tab === "profile" && <ProfileTab />}
            {tab === "orders" && <OrdersTab />}
            {tab === "addresses" && <AddressesTab />}
          </div>
        </div>
      </div>
    </div>
  );
}

function ProfileTab() {
  const { user, updateUser } = useAuth();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    name: user!.name,
    phone: user!.phone ?? "",
  });

  function handleSave() {
    if (!form.name.trim()) { toast.error("Name cannot be empty"); return; }
    updateUser({ name: form.name, phone: form.phone });
    toast.success("Profile updated");
    setEditing(false);
  }

  return (
    <div className="bg-white rounded-sm shadow-soft p-5 sm:p-6">
      <div className="flex items-center justify-between mb-5">
        <h2 className="font-serif text-xl text-foreground">Personal Information</h2>
        {!editing ? (
          <button
            onClick={() => setEditing(true)}
            className="flex items-center gap-1.5 text-[11px] tracking-[0.22em] uppercase text-maroon hover:underline"
          >
            <Edit2 size={12} /> Edit
          </button>
        ) : (
          <div className="flex gap-3">
            <button onClick={handleSave} className="flex items-center gap-1 text-[11px] tracking-[0.22em] uppercase text-maroon hover:underline">
              <Check size={12} /> Save
            </button>
            <button
              onClick={() => { setEditing(false); setForm({ name: user!.name, phone: user!.phone ?? "" }); }}
              className="flex items-center gap-1 text-[11px] tracking-[0.22em] uppercase text-foreground/50 hover:underline"
            >
              <X size={12} /> Cancel
            </button>
          </div>
        )}
      </div>

      <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
        <InfoField
          label="Full Name"
          value={form.name}
          editing={editing}
          onChange={(v) => setForm((f) => ({ ...f, name: v }))}
        />
        <InfoField label="Email Address" value={user!.email} editing={false} />
        <InfoField
          label="Phone Number"
          value={form.phone}
          editing={editing}
          onChange={(v) => setForm((f) => ({ ...f, phone: v }))}
          placeholder="10-digit mobile number"
        />
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 sm:gap-4 mt-7 pt-6 border-t border-maroon/10">
        {[
          { label: "Total Orders", value: user!.orders.length },
          { label: "Wishlist", value: 0 },
          { label: "Addresses", value: user!.addresses.length },
        ].map(({ label, value }) => (
          <div key={label} className="text-center">
            <p className="font-serif text-2xl sm:text-3xl text-maroon">{value}</p>
            <p className="text-[9px] sm:text-[10px] tracking-[0.18em] sm:tracking-[0.22em] uppercase text-foreground/50 mt-1 leading-tight">{label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function OrdersTab() {
  const { user } = useAuth();
  const orders = user!.orders;

  if (orders.length === 0) {
    return (
      <div className="bg-white rounded-sm shadow-soft p-8 sm:p-10 text-center">
        <Package size={36} className="text-maroon/30 mx-auto mb-4" />
        <h3 className="font-serif text-xl text-foreground">No orders yet</h3>
        <p className="text-foreground/60 mt-2 text-sm">Your order history will appear here.</p>
        <Link
          to="/"
          className="inline-block mt-5 bg-maroon text-primary-foreground px-6 py-2.5 text-[11px] tracking-[0.28em] uppercase hover:bg-foreground transition-colors rounded-sm"
        >
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {orders.map((order) => (
        <div key={order.id} className="bg-white rounded-sm shadow-soft p-4 sm:p-5">
          <div className="flex items-start justify-between mb-4 gap-3">
            <div className="min-w-0">
              <p className="text-[10px] tracking-[0.28em] uppercase text-foreground/50">Order ID</p>
              <p className="font-medium text-foreground mt-0.5 text-sm truncate">{order.id}</p>
              <p className="text-xs text-foreground/50 mt-0.5">
                {new Date(order.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
              </p>
            </div>
            <span className={`shrink-0 text-[10px] tracking-[0.18em] uppercase px-2.5 py-1.5 rounded-sm ${
              order.status === "Delivered" ? "bg-green-50 text-green-700" :
              order.status === "Shipped" ? "bg-blue-50 text-blue-700" :
              order.status === "Cancelled" ? "bg-red-50 text-red-700" :
              "bg-maroon/10 text-maroon"
            }`}>
              {order.status}
            </span>
          </div>

          <div className="space-y-3">
            {order.items.map((item) => (
              <div key={`${item.productId}-${item.size}`} className="flex gap-3">
                <img
                  src={item.productImage}
                  alt={item.productName}
                  className="w-11 sm:w-12 rounded-sm bg-sand object-cover shrink-0"
                  style={{ height: "3.5rem" }}
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-foreground leading-snug line-clamp-2">{item.productName}</p>
                  <p className="text-xs text-foreground/50">Size: {item.size} · Qty: {item.quantity}</p>
                </div>
                <p className="text-sm text-maroon font-medium shrink-0">{formatINR(item.price * item.quantity)}</p>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between mt-4 pt-4 border-t border-maroon/10">
            <span className="text-sm text-foreground/60">Order Total</span>
            <span className="font-serif text-lg text-maroon">{formatINR(order.total)}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

function AddressesTab() {
  const { user, updateUser } = useAuth();
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState({ label: "", line1: "", line2: "", city: "", state: "", pincode: "" });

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
      pincode: form.pincode,
    };
    updateUser({ addresses: [...user!.addresses, newAddr] });
    toast.success("Address saved");
    setAdding(false);
    setForm({ label: "", line1: "", line2: "", city: "", state: "", pincode: "" });
  }

  function handleDelete(id: string) {
    updateUser({ addresses: user!.addresses.filter((a) => a.id !== id) });
    toast.success("Address removed");
  }

  return (
    <div className="space-y-4">
      {user!.addresses.map((addr) => (
        <div key={addr.id} className="bg-white rounded-sm shadow-soft p-4 sm:p-5 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[10px] tracking-[0.28em] uppercase text-green mb-1">{addr.label}</p>
            <p className="text-sm text-foreground">{addr.line1}{addr.line2 ? `, ${addr.line2}` : ""}</p>
            <p className="text-sm text-foreground/70">{addr.city}, {addr.state} – {addr.pincode}</p>
          </div>
          <button
            onClick={() => handleDelete(addr.id)}
            className="text-foreground/30 hover:text-maroon transition-colors p-1 shrink-0"
            aria-label="Delete address"
          >
            <X size={15} />
          </button>
        </div>
      ))}

      {adding ? (
        <div className="bg-white rounded-sm shadow-soft p-5 sm:p-6">
          <h3 className="font-serif text-lg text-foreground mb-4">New Address</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { label: "Label (e.g. Home)", name: "label", placeholder: "Home", span: false },
              { label: "Address Line 1 *", name: "line1", placeholder: "Street, area", span: true },
              { label: "Address Line 2", name: "line2", placeholder: "Landmark (optional)", span: true },
              { label: "City *", name: "city", placeholder: "", span: false },
              { label: "State *", name: "state", placeholder: "", span: false },
              { label: "Pincode *", name: "pincode", placeholder: "6-digit", span: false },
            ].map(({ label, name, placeholder, span }) => (
              <div key={name} className={span ? "sm:col-span-2" : ""}>
                <label className="block text-[10px] tracking-[0.28em] uppercase text-foreground/60 mb-1.5">{label}</label>
                <input
                  type="text"
                  value={(form as Record<string, string>)[name]}
                  onChange={(e) => setForm((f) => ({ ...f, [name]: e.target.value }))}
                  placeholder={placeholder}
                  className="w-full border border-maroon/20 rounded-sm px-3 py-2.5 text-sm focus:outline-none focus:border-maroon bg-transparent"
                />
              </div>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row gap-3 mt-5">
            <button
              onClick={handleAdd}
              className="bg-maroon text-primary-foreground px-6 py-2.5 text-[11px] tracking-[0.28em] uppercase hover:bg-foreground transition-colors rounded-sm"
            >
              Save Address
            </button>
            <button
              onClick={() => setAdding(false)}
              className="border border-maroon/25 text-foreground/60 px-6 py-2.5 text-[11px] tracking-[0.28em] uppercase hover:border-maroon hover:text-maroon transition-colors rounded-sm"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setAdding(true)}
          className="w-full border-2 border-dashed border-maroon/25 rounded-sm py-5 text-[11px] tracking-[0.28em] uppercase text-foreground/50 hover:border-maroon hover:text-maroon transition-colors"
        >
          + Add New Address
        </button>
      )}
    </div>
  );
}

function InfoField({
  label,
  value,
  editing,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  editing: boolean;
  onChange?: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <div>
      <p className="text-[10px] tracking-[0.28em] uppercase text-foreground/50 mb-1.5">{label}</p>
      {editing && onChange ? (
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full border border-maroon/20 rounded-sm px-3 py-2.5 text-sm focus:outline-none focus:border-maroon bg-transparent"
        />
      ) : (
        <p className="text-sm text-foreground py-2.5">
          {value || <span className="text-foreground/30">Not set</span>}
        </p>
      )}
    </div>
  );
}

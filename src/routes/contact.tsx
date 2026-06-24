import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/layout/PageHeader";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import img from "@/assets/newsletter-bg.jpg";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact · Visit Our Chennai Atelier — Aarambh" },
      { name: "description", content: "Visit Aarambh's flagship atelier on Cathedral Road, Chennai. Bridal consults by appointment." },
      { property: "og:title", content: "Contact — Aarambh Couture" },
      { property: "og:description", content: "Visit the Aarambh atelier on Cathedral Road, Chennai." },
    ],
  }),
  component: Page,
});

function Page() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  return (
    <>
      <PageHeader
        eyebrow="The Atelier"
        title="Come, be <em class='not-italic text-green'>draped</em>"
        subtitle="Walk-ins welcome. Bridal consultations by appointment."
        image={img}
      />
      <section className="py-24 bg-ivory">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-10 grid lg:grid-cols-2 gap-16">
          <div className="space-y-8">
            {[
              { icon: MapPin, label: "Flagship Atelier", value: "24, Cathedral Road, Chennai 600086, Tamil Nadu" },
              { icon: Phone, label: "Call us", value: "+91 44 4500 1986" },
              { icon: Mail, label: "Write to us", value: "atelier@aarambh.in" },
              { icon: Clock, label: "Hours", value: "Mon–Sat · 10:30 am to 8:30 pm" },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex gap-5 items-start">
                <div className="w-12 h-12 rounded-full border border-green/50 flex items-center justify-center text-green shrink-0">
                  <Icon size={18} />
                </div>
                <div>
                  <p className="text-[10px] tracking-[0.32em] uppercase text-green">{label}</p>
                  <p className="font-serif text-xl text-foreground mt-1.5">{value}</p>
                </div>
              </div>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              toast.success("Thank you — we'll be in touch within 24 hours.");
              setForm({ name: "", email: "", message: "" });
            }}
            className="bg-sand p-10 rounded-sm space-y-5"
          >
            <h2 className="font-display text-3xl text-maroon">Send us a note</h2>
            <div>
              <label className="text-[10px] tracking-[0.28em] uppercase text-foreground/70">Name</label>
              <input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full mt-2 bg-transparent border-b border-maroon/30 py-3 focus:outline-none focus:border-maroon"
              />
            </div>
            <div>
              <label className="text-[10px] tracking-[0.28em] uppercase text-foreground/70">Email</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full mt-2 bg-transparent border-b border-maroon/30 py-3 focus:outline-none focus:border-maroon"
              />
            </div>
            <div>
              <label className="text-[10px] tracking-[0.28em] uppercase text-foreground/70">Message</label>
              <textarea
                required
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full mt-2 bg-transparent border-b border-maroon/30 py-3 focus:outline-none focus:border-maroon resize-none"
              />
            </div>
            <button
              type="submit"
              className="bg-maroon text-primary-foreground px-8 py-4 text-[11px] tracking-[0.32em] uppercase rounded-sm hover:bg-foreground transition-colors"
            >
              Send Enquiry
            </button>
          </form>
        </div>
      </section>
    </>
  );
}

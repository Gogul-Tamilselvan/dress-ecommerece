import { useState } from "react";
import bg from "@/assets/newsletter-bg.jpg";
import { toast } from "sonner";
import { ArrowRight } from "lucide-react";

export function Newsletter() {
  const [email, setEmail] = useState("");
  return (
    <section className="relative py-28">
      <img src={bg} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-foreground/60" />
      <div className="relative mx-auto max-w-2xl px-6 text-center text-primary-foreground">
        <span className="divider-green !text-green">Join Aarambh</span>
        <h2 className="font-display text-5xl md:text-6xl mt-6 leading-[1]">
          Join our fashion <em className="not-italic text-green">community</em>
        </h2>
        <p className="mt-5 text-primary-foreground/80">
          Be first to the festive drops, atelier dispatches, and bridal previews — once a fortnight, beautifully written.
        </p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (email) {
              toast.success("Welcome to Aarambh. Check your inbox.");
              setEmail("");
            }
          }}
          className="mt-10 flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
        >
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            className="flex-1 bg-ivory/10 backdrop-blur border border-ivory/30 px-5 py-4 text-sm text-primary-foreground placeholder:text-primary-foreground/50 rounded-sm focus:outline-none focus:border-green"
          />
          <button
            type="submit"
            className="bg-green text-foreground px-6 py-4 text-[11px] tracking-[0.32em] uppercase rounded-sm hover:bg-ivory transition-colors inline-flex items-center justify-center gap-2"
          >
            Subscribe <ArrowRight size={14} />
          </button>
        </form>
      </div>
    </section>
  );
}

import { Quote, Star } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import look3 from "@/assets/reallook-3.jpg";
import look1 from "@/assets/reallook-1.jpg";
import look2 from "@/assets/reallook-2.jpg";

const items = [
  {
    img: look3,
    name: "Anaya R., Coimbatore",
    text: "My bridal saree from Aarambh felt heirloom from the first drape — the zari work is the kind you only see in old family weddings.",
    role: "Bride · Reception Saree",
  },
  {
    img: look1,
    name: "Lakshmi V., Bengaluru",
    text: "I ordered a Banarasi for my engagement and it arrived in cloth packaging with handwritten care notes. Truly couture-house service.",
    role: "Engagement Drape",
  },
  {
    img: look2,
    name: "Priya M., Chennai",
    text: "Their kurti collection is my work-week staple. Soft cotton, beautiful prints, and the fit is consistently flattering.",
    role: "Repeat Customer · 12 orders",
  },
];

export function Testimonials() {
  return (
    <section className="py-24 bg-sand">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <SectionHeading
          eyebrow="From our Sisters"
          title="Words from <em class='not-italic text-green'>brides &amp; muses</em>"
        />
        <div className="grid md:grid-cols-3 gap-6 mt-14">
          {items.map((t) => (
            <figure key={t.name} className="bg-ivory p-8 rounded-sm shadow-soft flex flex-col">
              <Quote size={22} className="text-green" />
              <blockquote className="font-serif text-lg text-foreground/85 leading-relaxed mt-4">
                "{t.text}"
              </blockquote>
              <div className="flex items-center gap-4 mt-6 pt-6 border-t border-maroon/15">
                <img src={t.img} alt={t.name} loading="lazy" className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <p className="text-sm text-maroon font-medium">{t.name}</p>
                  <p className="text-[10px] tracking-[0.28em] uppercase text-foreground/60 mt-0.5">{t.role}</p>
                </div>
                <div className="ml-auto flex">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={12} className="fill-green text-green" />
                  ))}
                </div>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

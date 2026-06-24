import look1 from "@/assets/reallook-1.jpg";
import look2 from "@/assets/reallook-2.jpg";
import look3 from "@/assets/reallook-3.jpg";
import look4 from "@/assets/reallook-4.jpg";
import { SectionHeading } from "./SectionHeading";

const looks = [
  { img: look3, name: "Anaya · Bridal Drape", price: "₹ 34,999" },
  { img: look1, name: "Lakshmi · Banarasi Pink", price: "₹ 19,999" },
  { img: look2, name: "Priya · Mustard Kurti", price: "₹ 2,499" },
  { img: look4, name: "Divya · Emerald Cascade", price: "₹ 14,999" },
];

export function RealLooks() {
  return (
    <section className="py-24 bg-ivory">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <SectionHeading
          eyebrow="Worn by you"
          title="Real looks, <em class='not-italic text-green'>real</em> stories"
          subtitle="Tagged from across India — share yours with #DrapedInAarambh."
        />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mt-14">
          {looks.map((l, i) => (
            <figure
              key={l.name}
              className={`group relative overflow-hidden rounded-sm bg-sand aspect-[3/4] ${
                i % 2 === 0 ? "lg:translate-y-6" : ""
              }`}
            >
              <img
                src={l.img}
                alt={l.name}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1100ms] group-hover:scale-[1.04]"
              />
              <figcaption className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-foreground/75 to-transparent text-primary-foreground">
                <p className="font-serif text-base">{l.name}</p>
                <p className="text-[11px] tracking-[0.28em] uppercase text-green mt-0.5">{l.price}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

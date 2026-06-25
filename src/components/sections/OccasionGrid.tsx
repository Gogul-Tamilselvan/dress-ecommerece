import { Link } from "@tanstack/react-router";
import bridal from "@/assets/bridal-banner.jpg";
import reception from "@/assets/collection-reception.jpg";
import festive from "@/assets/festive-banner.jpg";
import temple from "@/assets/collection-temple.jpg";
import cotton from "@/assets/product-cotton-1.jpg";
import kurti from "@/assets/reallook-2.jpg";
import { SectionHeading } from "./SectionHeading";

const occasions = [
  { name: "Wedding", img: bridal, to: "/wedding" },
  { name: "Reception", img: reception, to: "/wedding" },
  { name: "Festive", img: festive, to: "/sarees" },
  { name: "Traditional", img: temple, to: "/sarees" },
  { name: "Daily Ethnic", img: cotton, to: "/sarees" },
  { name: "Party", img: kurti, to: "/party-wear" },
] as const;

export function OccasionGrid() {
  return (
    <section className="py-24 bg-sand">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <SectionHeading
          eyebrow="Dress the Moment"
          title="An <em class='not-italic text-green'>occasion</em> for every weave"
        />
        <div className="grid grid-cols-2 md:grid-cols-3 gap-5 mt-14">
          {occasions.map((o) => (
            <Link to={o.to} key={o.name} className="group relative overflow-hidden rounded-sm aspect-[5/4]">
              <img
                src={o.img}
                alt={o.name}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-[1000ms] group-hover:scale-[1.05]"
              />
              <div className="absolute inset-0 bg-foreground/30 group-hover:bg-foreground/50 transition-colors" />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-primary-foreground">
                <span className="text-[10px] tracking-[0.4em] uppercase text-green">Occasion</span>
                <h3 className="font-display text-3xl md:text-4xl mt-2">{o.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

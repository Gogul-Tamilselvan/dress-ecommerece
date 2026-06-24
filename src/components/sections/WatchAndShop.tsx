import { Play, Heart } from "lucide-react";
import look1 from "@/assets/reallook-1.jpg";
import look2 from "@/assets/reallook-2.jpg";
import look3 from "@/assets/reallook-3.jpg";
import look4 from "@/assets/reallook-4.jpg";
import temple from "@/assets/collection-temple.jpg";
import reception from "@/assets/collection-reception.jpg";
import { SectionHeading } from "./SectionHeading";

const reels = [
  { img: look3, handle: "@meera.weds", caption: "Bridal saree drape tutorial" },
  { img: look1, handle: "@sareediaries", caption: "Styling Banarasi for receptions" },
  { img: look2, handle: "@chennai.style", caption: "5 ways to style a mustard kurti" },
  { img: temple, handle: "@silkstory", caption: "Temple borders explained" },
  { img: reception, handle: "@bridalbygowri", caption: "Pastel reception lehenga look" },
  { img: look4, handle: "@aarambh", caption: "Emerald Kanchi in motion" },
];

export function WatchAndShop() {
  return (
    <section className="py-24 bg-ivory">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <SectionHeading
          eyebrow="Watch & Shop"
          title="Style stories, <em class='not-italic text-green'>shoppable</em>"
        />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mt-14">
          {reels.map((r) => (
            <article key={r.handle + r.caption} className="group relative aspect-[9/16] overflow-hidden rounded-sm bg-sand">
              <img
                src={r.img}
                alt={r.caption}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 to-transparent" />
              <div className="absolute top-3 right-3 w-9 h-9 rounded-full bg-ivory/30 backdrop-blur flex items-center justify-center text-primary-foreground">
                <Play size={14} className="fill-current" />
              </div>
              <div className="absolute bottom-3 left-3 right-3 text-primary-foreground">
                <p className="text-[10px] tracking-[0.32em] uppercase text-green">{r.handle}</p>
                <p className="text-xs mt-1 leading-snug">{r.caption}</p>
              </div>
              <button
                aria-label="like"
                className="absolute top-3 left-3 w-9 h-9 rounded-full bg-ivory/30 backdrop-blur flex items-center justify-center text-primary-foreground"
              >
                <Heart size={13} />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

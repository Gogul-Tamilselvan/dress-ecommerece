import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/layout/PageHeader";
import { ProductListing } from "@/components/layout/ProductListing";
import img from "@/assets/collection-reception.jpg";

export const Route = createFileRoute("/wedding")({
  head: () => ({
    meta: [
      { title: "Wedding Collection · Reception & Festive — Aarambh" },
      { name: "description", content: "Reception lehengas, festive silks and ceremony-ready ensembles — every event in the week, beautifully dressed." },
      { property: "og:title", content: "Wedding Collection — Aarambh Couture" },
      { property: "og:description", content: "Reception lehengas and festive silks for the entire wedding week." },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHeader
        eyebrow="The Wedding Week"
        title="Seven days, <em class='not-italic text-green'>seven</em> drapes"
        subtitle="From mehendi to reception — a wardrobe curated for every ceremony."
        image={img}
      />
      <ProductListing
        title="Wedding"
        filter={(p) =>
          p.category === "Bridal Sarees" ||
          p.category === "Lehengas" ||
          p.category === "Kanchipuram Sarees"
        }
      />
    </>
  );
}

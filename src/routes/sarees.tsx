import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/layout/PageHeader";
import { ProductListing } from "@/components/layout/ProductListing";
import img from "@/assets/collection-temple.jpg";

export const Route = createFileRoute("/sarees")({
  head: () => ({
    meta: [
      { title: "Sarees · Kanchipuram, Cotton & Half Sarees — Aarambh Couture" },
      { name: "description", content: "Shop heirloom Kanchipuram silks, hand-loom Chettinad cotton sarees and traditional Tamil Nadu half sarees from Aarambh's Chennai atelier." },
      { property: "og:title", content: "Sarees — Aarambh Couture" },
      { property: "og:description", content: "Heirloom silk and cotton sarees, hand-finished in Tamil Nadu." },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHeader
        eyebrow="The Saree House"
        title="Six yards of <em class='not-italic text-green'>heritage</em>"
        subtitle="From Kanchipuram silks to hand-loom Chettinad cottons — the weaves that define a Tamil Nadu wardrobe."
        image={img}
      />
      <ProductListing
        title="Sarees"
        filter={(p) =>
          p.category === "Kanchipuram Sarees" ||
          p.category === "Cotton Sarees" ||
          p.category === "Half Sarees"
        }
      />
    </>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/layout/PageHeader";
import { ProductListing } from "@/components/layout/ProductListing";
import img from "@/assets/collection-sequins.jpg";

export const Route = createFileRoute("/party-wear")({
  head: () => ({
    meta: [
      { title: "Party Wear · Gowns & Indo-Western — Aarambh Couture" },
      { name: "description", content: "Sequin gowns, saree-gown hybrids and indo-western silhouettes for cocktails, sangeets and evening occasions." },
      { property: "og:title", content: "Party Wear — Aarambh Couture" },
      { property: "og:description", content: "Sequin gowns and indo-western silhouettes for evening occasions." },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHeader
        eyebrow="After Hours"
        title="Evening wear, <em class='not-italic text-green'>cinematic</em>"
        subtitle="Cocktails, sangeets, gallery openings. Modern silhouettes with old-world craft."
        image={img}
      />
      <ProductListing
        title="Party Wear"
        filter={(p) => p.category === "Party Wear Gowns" || p.category === "Indo-Western Wear"}
      />
    </>
  );
}

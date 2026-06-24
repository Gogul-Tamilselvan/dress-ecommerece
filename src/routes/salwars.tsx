import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/layout/PageHeader";
import { ProductListing } from "@/components/layout/ProductListing";
import img from "@/assets/product-salwar-1.jpg";

export const Route = createFileRoute("/salwars")({
  head: () => ({
    meta: [
      { title: "Designer Salwars & Kurti Sets — Aarambh Couture" },
      { name: "description", content: "Designer salwar suits and kurti sets in georgette, cotton and crepe — soft palettes, rich embroidery." },
      { property: "og:title", content: "Salwars — Aarambh Couture" },
      { property: "og:description", content: "Designer salwars and kurtis from Aarambh." },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHeader
        eyebrow="The Salwar Edit"
        title="Soft silhouettes, <em class='not-italic text-green'>storied</em> craft"
        subtitle="Designer salwars and kurti sets — built for celebrations, sized for ease."
        image={img}
      />
      <ProductListing
        title="Salwars & Kurtis"
        filter={(p) => p.category === "Designer Salwars" || p.category === "Kurti Collections"}
      />
    </>
  );
}

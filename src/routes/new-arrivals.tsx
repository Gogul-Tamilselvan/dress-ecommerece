import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/layout/PageHeader";
import { ProductListing } from "@/components/layout/ProductListing";
import img from "@/assets/hero-main.jpg";

export const Route = createFileRoute("/new-arrivals")({
  head: () => ({
    meta: [
      { title: "New Arrivals — Aarambh Couture" },
      { name: "description", content: "This week's atelier arrivals — limited weaves, new colour stories, hand-finished in Chennai." },
      { property: "og:title", content: "New Arrivals — Aarambh Couture" },
      { property: "og:description", content: "This week's new pieces from the Aarambh atelier." },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHeader
        eyebrow="Fresh from the loom"
        title="New <em class='not-italic text-green'>arrivals</em>"
        subtitle="The atelier's weekly drop — pieces ship in small, considered batches."
        image={img}
      />
      <ProductListing title="New Arrivals" filter={() => true} />
    </>
  );
}

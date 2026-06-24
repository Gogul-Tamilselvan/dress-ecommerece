import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/layout/PageHeader";
import { ProductListing } from "@/components/layout/ProductListing";
import img from "@/assets/bridal-banner.jpg";

export const Route = createFileRoute("/bridal")({
  head: () => ({
    meta: [
      { title: "Bridal Collection · Heirloom Sarees & Lehengas — Aarambh" },
      { name: "description", content: "Heirloom bridal sarees and lehengas — hand-zari, pearl jaal, and temple borders for the most important day." },
      { property: "og:title", content: "Bridal — Aarambh Couture" },
      { property: "og:description", content: "Heirloom bridal sarees and lehengas from Aarambh." },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHeader
        eyebrow="The Bridal Atelier"
        title="For the <em class='not-italic text-green'>most worn</em> day of your life"
        subtitle="Booked by appointment, finished by hand. Our bridal silks are stitched, embroidered and signed in our Chennai atelier."
        image={img}
      />
      <ProductListing
        title="Bridal"
        filter={(p) => p.category === "Bridal Sarees" || p.category === "Lehengas"}
      />
    </>
  );
}
